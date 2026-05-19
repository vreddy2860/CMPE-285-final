import { Router } from 'express';
import db from './db.js';
import { validateVoteBody, validateSessionId } from './validation.js';

const router = Router();

const touchSession = db.prepare(`
  INSERT INTO sessions (id, last_active_at) VALUES (?, datetime('now'))
  ON CONFLICT(id) DO UPDATE SET last_active_at = datetime('now')
`);

const getItems = db.prepare(`
  SELECT id, label, species, description, image_url AS imageUrl FROM items ORDER BY id
`);

const getItemExists = db.prepare(`SELECT 1 FROM items WHERE id = ?`);

const upsertVote = db.prepare(`
  INSERT INTO votes (item_id, session_id, choice, decision_ms)
  VALUES (?, ?, ?, ?)
  ON CONFLICT(item_id, session_id) DO UPDATE SET
    choice = excluded.choice,
    decision_ms = excluded.decision_ms,
    created_at = datetime('now')
`);

const deleteVote = db.prepare(`
  DELETE FROM votes WHERE item_id = ? AND session_id = ?
`);

const getResults = db.prepare(`
  SELECT
    i.id,
    i.label,
    i.species,
    i.description,
    i.image_url AS imageUrl,
    COALESCE(SUM(CASE WHEN v.choice = 'yes' THEN 1 ELSE 0 END), 0) AS yesCount,
    COALESCE(SUM(CASE WHEN v.choice = 'no' THEN 1 ELSE 0 END), 0) AS noCount,
    COUNT(v.id) AS totalVotes,
    COUNT(DISTINCT v.session_id) AS voterCount
  FROM items i
  LEFT JOIN votes v ON v.item_id = i.id
  GROUP BY i.id
  ORDER BY i.id
`);

const getUserVotes = db.prepare(`
  SELECT item_id AS itemId, choice FROM votes WHERE session_id = ?
`);

const getLastVote = db.prepare(`
  SELECT item_id AS itemId, choice, created_at AS createdAt
  FROM votes
  WHERE session_id = ?
  ORDER BY created_at DESC
  LIMIT 1
`);

const logEvent = db.prepare(`
  INSERT INTO analytics_events (session_id, event_type, payload)
  VALUES (?, ?, ?)
`);

router.get('/health', (_req, res) => {
  res.json({ ok: true });
});

router.post('/session', (req, res) => {
  const sessionId = req.body?.sessionId;
  if (!validateSessionId(sessionId)) {
    return res.status(400).json({ error: 'Invalid sessionId' });
  }
  touchSession.run(sessionId);
  res.json({ sessionId });
});

router.get('/items', (_req, res) => {
  const items = getItems.all();
  res.json({ items, count: items.length });
});

router.post('/vote', (req, res) => {
  const parsed = validateVoteBody(req.body);
  if (!parsed.ok) {
    return res.status(400).json({ error: 'Validation failed', details: parsed.errors });
  }

  const { itemId, choice, sessionId, decisionMs } = parsed.value;

  if (!getItemExists.get(itemId)) {
    return res.status(404).json({ error: 'Item not found' });
  }

  touchSession.run(sessionId);

  const info = upsertVote.run(itemId, sessionId, choice, decisionMs);

  logEvent.run(sessionId, 'vote', JSON.stringify({ itemId, choice, decisionMs }));

  res.json({
    ok: true,
    itemId,
    choice,
    sessionId,
    /** INSERT OR REPLACE on UNIQUE(item_id, session_id) — one vote per user per item */
    deduped: true,
    updated: info.changes > 0,
  });
});

router.delete('/vote', (req, res) => {
  const { itemId, sessionId } = req.body ?? {};
  if (!validateSessionId(sessionId) || typeof itemId !== 'string' || !itemId.trim()) {
    return res.status(400).json({ error: 'itemId and sessionId required' });
  }
  const result = deleteVote.run(itemId.trim(), sessionId);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Vote not found' });
  }
  logEvent.run(sessionId, 'undo', JSON.stringify({ itemId }));
  res.json({ ok: true, itemId });
});

router.get('/votes/me', (req, res) => {
  const sessionId = req.query.sessionId;
  if (!validateSessionId(sessionId)) {
    return res.status(400).json({ error: 'sessionId query param required' });
  }
  const votes = getUserVotes.all(sessionId);
  res.json({ votes });
});

router.get('/vote/last', (req, res) => {
  const sessionId = req.query.sessionId;
  if (!validateSessionId(sessionId)) {
    return res.status(400).json({ error: 'sessionId query param required' });
  }
  const last = getLastVote.get(sessionId);
  res.json({ last: last ?? null });
});

router.get('/results', (req, res) => {
  const sort = req.query.sort || 'most-loved';
  const filter = req.query.filter || 'all';
  const sessionId = req.query.sessionId;
  const rows = getResults.all();

  let userVoteMap = new Map();
  if (validateSessionId(sessionId)) {
    userVoteMap = new Map(getUserVotes.all(sessionId).map((v) => [v.itemId, v.choice]));
  }

  let enriched = rows.map((r) => {
    const total = r.yesCount + r.noCount;
    const yesRate = total > 0 ? r.yesCount / total : 0;
    const divisiveness = total > 0 ? 1 - Math.abs(yesRate - 0.5) * 2 : 0;
    const yourVote = userVoteMap.get(r.id) ?? null;
    return {
      ...r,
      yesRate,
      divisiveness,
      skipped: total === 0,
      voterCount: r.voterCount ?? total,
      yourVote,
    };
  });

  const filters = {
    all: () => true,
    'has-votes': (r) => r.voterCount > 0,
    'no-votes': (r) => r.voterCount === 0,
    'my-yes': (r) => r.yourVote === 'yes',
    'my-no': (r) => r.yourVote === 'no',
    Dog: (r) => r.species === 'Dog',
    Cat: (r) => r.species === 'Cat',
    Rabbit: (r) => r.species === 'Rabbit',
    'Guinea pig': (r) => r.species === 'Guinea pig',
    Parrot: (r) => r.species === 'Parrot',
    Hamster: (r) => r.species === 'Hamster',
    Turtle: (r) => r.species === 'Turtle',
    Ferret: (r) => r.species === 'Ferret',
  };

  const filterFn = filters[filter] || filters.all;
  enriched = enriched.filter(filterFn);

  const sorters = {
    'most-loved': (a, b) => b.yesRate - a.yesRate || b.voterCount - a.voterCount,
    'most-hated': (a, b) => a.yesRate - b.yesRate || b.voterCount - a.voterCount,
    'most-divisive': (a, b) => b.divisiveness - a.divisiveness || b.voterCount - a.voterCount,
    'most-voted': (a, b) => b.voterCount - a.voterCount,
    'most-skipped': (a, b) => Number(a.skipped) - Number(b.skipped) || a.label.localeCompare(b.label),
  };

  const sorter = sorters[sort] || sorters['most-loved'];
  enriched.sort(sorter);

  res.json({
    results: enriched,
    sort,
    filter,
    availableSorts: Object.keys(sorters),
    availableFilters: Object.keys(filters),
    updatedAt: new Date().toISOString(),
  });
});

router.get('/matches', (req, res) => {
  const sessionId = req.query.sessionId;
  const threshold = Math.min(1, Math.max(0, Number(req.query.threshold ?? 0.6)));
  if (!validateSessionId(sessionId)) {
    return res.status(400).json({ error: 'sessionId query param required' });
  }

  const userVotes = getUserVotes.all(sessionId).filter((v) => v.choice === 'yes');
  const yesIds = new Set(userVotes.map((v) => v.itemId));
  const results = getResults.all()
    .filter((r) => yesIds.has(r.id))
    .map((r) => {
      const total = r.yesCount + r.noCount;
      const yesRate = total > 0 ? r.yesCount / total : 0;
      return { ...r, yesRate, totalVotes: total };
    })
    .filter((r) => r.yesRate >= threshold)
    .sort((a, b) => b.yesRate - a.yesRate);

  res.json({ matches: results, threshold });
});

router.get('/analytics', (_req, res) => {
  const totals = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM votes) AS totalVotes,
      (SELECT COUNT(DISTINCT session_id) FROM votes) AS votingSessions,
      (SELECT COUNT(*) FROM sessions) AS totalSessions,
      (SELECT COUNT(*) FROM items) AS totalItems,
      (SELECT AVG(decision_ms) FROM votes WHERE decision_ms IS NOT NULL) AS avgDecisionMs
    `
  ).get();

  const recentSwipes = db.prepare(`
    SELECT COUNT(*) AS c FROM votes
    WHERE created_at >= datetime('now', '-1 hour')
  `).get();

  res.json({
    ...totals,
    swipesLastHour: recentSwipes.c,
  });
});

/** Admin: wipe all votes (removes test-session / multi-browser demo noise) */
router.post('/admin/reset-votes', (req, res) => {
  const { adminKey } = req.body ?? {};
  if (adminKey !== process.env.ADMIN_KEY && adminKey !== 'dev-admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  db.exec('DELETE FROM votes; DELETE FROM analytics_events;');
  res.json({ ok: true, message: 'All votes cleared' });
});

/** Admin: add item without code deploy */
router.post('/admin/items', (req, res) => {
  const { id, label, description, image_url: imageUrl, adminKey } = req.body ?? {};
  if (adminKey !== process.env.ADMIN_KEY && adminKey !== 'dev-admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const species = req.body?.species || 'Dog';
  if (!id || !label || !description || !imageUrl) {
    return res.status(400).json({ error: 'id, label, description, image_url required' });
  }
  db.prepare(`
    INSERT OR REPLACE INTO items (id, label, species, description, image_url)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, label, species, description, imageUrl);
  res.status(201).json({ ok: true, id });
});

export default router;
