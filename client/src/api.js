const API = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data.error || data.details?.join?.(', ') || res.statusText;
    throw new Error(msg);
  }
  return data;
}

export const api = {
  touchSession: (sessionId) =>
    request('/session', { method: 'POST', body: JSON.stringify({ sessionId }) }),

  getItems: () => request('/items'),

  getMyVotes: (sessionId) => request(`/votes/me?sessionId=${encodeURIComponent(sessionId)}`),

  vote: (payload) =>
    request('/vote', { method: 'POST', body: JSON.stringify(payload) }),

  undoVote: (itemId, sessionId) =>
    request('/vote', {
      method: 'DELETE',
      body: JSON.stringify({ itemId, sessionId }),
    }),

  getResults: (sort = 'most-loved', filter = 'all', sessionId) => {
    const params = new URLSearchParams({ sort, filter });
    if (sessionId) params.set('sessionId', sessionId);
    return request(`/results?${params}`);
  },

  getMatches: (sessionId, threshold = 0.6) =>
    request(
      `/matches?sessionId=${encodeURIComponent(sessionId)}&threshold=${threshold}`
    ),

  getAnalytics: () => request('/analytics'),
};
