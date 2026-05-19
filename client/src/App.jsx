import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import { useSession } from './hooks/useSession.js';
import SwipeDeck from './components/SwipeDeck.jsx';
import ResultsPanel from './components/ResultsPanel.jsx';
import MatchesPanel from './components/MatchesPanel.jsx';

const POLL_MS = 4000;

export default function App() {
  const { sessionId } = useSession();
  const [tab, setTab] = useState('swipe');

  const [items, setItems] = useState([]);
  const [voteMap, setVoteMap] = useState(() => new Map());
  const [sort, setSort] = useState('most-loved');
  const [filter, setFilter] = useState('all');
  const [results, setResults] = useState([]);
  const [matches, setMatches] = useState([]);
  const [matchThreshold, setMatchThreshold] = useState(0.6);
  const [analytics, setAnalytics] = useState(null);

  const [pollCount, setPollCount] = useState(0);

  const [error, setError] = useState(null);
  const [loadingBootstrap, setLoadingBootstrap] = useState(true);

  const hydrate = useCallback(async () => {
    setError(null);
    try {
      const [{ items: list }, mine] = await Promise.all([
        api.getItems(),
        api.getMyVotes(sessionId),
      ]);

      const m = new Map((mine.votes ?? []).map((v) => [v.itemId, v.choice]));
      setVoteMap(m);
      setItems(list ?? []);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load');
    } finally {
      setLoadingBootstrap(false);
    }
  }, [sessionId]);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const bumpPoll = () => setPollCount((n) => n + 1);

  useEffect(() => {
    if (tab !== 'results') return undefined;

    let cancelled = false;
    async function poll() {
      try {
        const [res, ana] = await Promise.all([
          api.getResults(sort, filter, sessionId),
          api.getAnalytics(),
        ]);
        if (!cancelled) {
          setResults(res.results ?? []);
          setAnalytics(ana);
          bumpPoll();
        }
      } catch (err) {
        console.error(err);
      }
    }

    poll();
    const id = setInterval(poll, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [tab, sort, filter, sessionId]);

  useEffect(() => {
    if (tab !== 'matches') return undefined;

    let cancelled = false;
    async function poll() {
      try {
        const [matchRes, ana] = await Promise.all([
          api.getMatches(sessionId, matchThreshold),
          api.getAnalytics(),
        ]);
        if (!cancelled) {
          setMatches(matchRes.matches ?? []);
          setAnalytics(ana);
          bumpPoll();
        }
      } catch (err) {
        console.error(err);
      }
    }

    poll();
    const id = setInterval(poll, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [tab, sessionId, matchThreshold]);

  const onVoted = useCallback((itemId, choice) => {
    setVoteMap((prev) => {
      const next = new Map(prev);
      if (choice == null) next.delete(itemId);
      else next.set(itemId, choice);
      return next;
    });
  }, []);

  const openResults = useCallback(() => {
    setTab('results');
  }, []);

  if (error && !loadingBootstrap) {
    return (
      <div className="app-shell">
        <div className="error-banner">
          <p>{error}</p>
          <button type="button" onClick={() => hydrate()}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (loadingBootstrap) {
    return (
      <div className="app-shell">
        <div className="loading-screen">Rounding up shelter pals…</div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Shelter Pals</h1>
          <p className="tagline">
            110 dog breeds — swipe right to adopt, left to pass · drag down for results.
          </p>
        </div>
        <span className="progress-pill">
          {analytics
            ? `${analytics.votingSessions} voter${analytics.votingSessions === 1 ? '' : 's'} · ${analytics.totalVotes} swipes`
            : 'Live'}
        </span>
      </header>

      <nav className="tab-bar" role="tablist" aria-label="Primary navigation">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'swipe'}
          className={tab === 'swipe' ? 'active' : ''}
          onClick={() => setTab('swipe')}
        >
          Swipe<span className="hint">meet pals</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'results'}
          className={tab === 'results' ? 'active' : ''}
          onClick={() => setTab('results')}
        >
          Results<span className="hint">crowd stats</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'matches'}
          className={tab === 'matches' ? 'active' : ''}
          onClick={() => setTab('matches')}
        >
          Matches<span className="hint">you × crowd</span>
        </button>
      </nav>

      <main className="main-panel">
        {tab === 'swipe' && (
          <SwipeDeck
            items={items}
            voteMap={voteMap}
            sessionId={sessionId}
            onVoted={onVoted}
            onNavigateResults={openResults}
          />
        )}
        {tab === 'results' && (
          <ResultsPanel
            results={results}
            loading={results.length === 0 && pollCount === 0}
            sort={sort}
            filter={filter}
            onSortChange={setSort}
            onFilterChange={setFilter}
            pollCount={pollCount}
          />
        )}
        {tab === 'matches' && (
          <MatchesPanel
            matches={matches}
            threshold={matchThreshold}
            onThresholdChange={setMatchThreshold}
          />
        )}
      </main>

      {(tab === 'results' || tab === 'matches') && analytics && (
        <footer style={{ paddingTop: 6 }}>
          <p
            style={{
              fontSize: '0.65rem',
              color: 'var(--muted)',
              textAlign: 'center',
              margin: 0,
            }}
          >
            Analytics ({pollCount} refreshes): {analytics.totalSessions} sessions tracked · avg
            swipe time{' '}
            {analytics.avgDecisionMs != null
              ? `${Math.round(analytics.avgDecisionMs)} ms`
              : '—'}{' '}
            · swipes last hour {analytics.swipesLastHour}
          </p>
        </footer>
      )}
    </div>
  );
}
