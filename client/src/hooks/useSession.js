import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

const STORAGE_KEY = 'shelter-pals-session-id';

function loadOrCreateSessionId() {
  let id = localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

export function useSession() {
  const [sessionId] = useState(loadOrCreateSessionId);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api.touchSession(sessionId).then(() => setReady(true)).catch(() => setReady(true));
  }, [sessionId]);

  const getVoteMap = useCallback(async () => {
    const { votes } = await api.getMyVotes(sessionId);
    return new Map(votes.map((v) => [v.itemId, v.choice]));
  }, [sessionId]);

  return { sessionId, ready, getVoteMap };
}
