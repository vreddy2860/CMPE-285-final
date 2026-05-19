const CHOICE_VALUES = new Set(['yes', 'no']);

export function validateVoteBody(body) {
  const errors = [];
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: ['Body must be a JSON object'] };
  }

  const { itemId, choice, sessionId, decisionMs } = body;

  if (typeof itemId !== 'string' || !itemId.trim()) {
    errors.push('itemId must be a non-empty string');
  } else if (itemId.length > 64) {
    errors.push('itemId is too long');
  }

  if (!CHOICE_VALUES.has(choice)) {
    errors.push('choice must be "yes" or "no"');
  }

  if (typeof sessionId !== 'string' || !sessionId.trim()) {
    errors.push('sessionId must be a non-empty string');
  } else if (sessionId.length > 128) {
    errors.push('sessionId is too long');
  }

  if (decisionMs !== undefined && decisionMs !== null) {
    const n = Number(decisionMs);
    if (!Number.isFinite(n) || n < 0 || n > 600_000) {
      errors.push('decisionMs must be a number between 0 and 600000');
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    value: {
      itemId: typeof itemId === 'string' ? itemId.trim() : undefined,
      choice,
      sessionId: typeof sessionId === 'string' ? sessionId.trim() : undefined,
      decisionMs: decisionMs == null ? null : Math.round(Number(decisionMs)),
    },
  };
}

export function validateSessionId(sessionId) {
  return typeof sessionId === 'string' && sessionId.length > 0 && sessionId.length <= 128;
}
