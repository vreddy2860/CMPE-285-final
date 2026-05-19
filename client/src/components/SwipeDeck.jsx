import { useCallback, useMemo, useRef, useState } from 'react';
import SwipeCard from './SwipeCard.jsx';
import { api } from '../api.js';

const PULL_PX = 72;

export default function SwipeDeck({
  items,
  voteMap,
  sessionId,
  onVoted,
  onNavigateResults,
}) {
  const [animating, setAnimating] = useState(false);
  const [flyChoice, setFlyChoice] = useState(null);
  const [lastVote, setLastVote] = useState(null);
  const cardShownAt = useRef(Date.now());
  const pullStart = useRef(null);
  const voteLock = useRef(false);

  const remaining = useMemo(
    () => items.filter((item) => !voteMap.has(item.id)),
    [items, voteMap]
  );

  const current = remaining[0];
  const next = remaining[1];
  const votedCount = items.length - remaining.length;
  const progress = items.length ? `${votedCount} / ${items.length}` : '0 / 0';

  const commitVote = useCallback(
    async (choice) => {
      if (!current || animating || voteLock.current) return;
      voteLock.current = true;
      setAnimating(true);
      setFlyChoice(choice);

      const decisionMs = Date.now() - cardShownAt.current;
      const itemId = current.id;

      try {
        await api.vote({ itemId, choice, sessionId, decisionMs });

        setTimeout(() => {
          setLastVote({ itemId, choice });
          onVoted(itemId, choice);
          setAnimating(false);
          setFlyChoice(null);
          voteLock.current = false;
          cardShownAt.current = Date.now();
        }, 320);
      } catch (err) {
        console.error(err);
        setAnimating(false);
        setFlyChoice(null);
        voteLock.current = false;
        alert(err.message || 'Could not save vote');
      }
    },
    [current, animating, sessionId, onVoted]
  );

  const handleUndo = async () => {
    if (!lastVote || animating) return;
    try {
      await api.undoVote(lastVote.itemId, sessionId);
      onVoted(lastVote.itemId, null);
      setLastVote(null);
      cardShownAt.current = Date.now();
    } catch (err) {
      alert(err.message || 'Undo failed');
    }
  };

  const onPullTouchStart = (e) => {
    if (animating) return;
    const p = e.touches?.[0] ?? e;
    pullStart.current = { x: p.clientX, y: p.clientY };
  };

  const onPullTouchMove = (e) => {
    if (!pullStart.current || animating) return;
    const p = e.touches?.[0] ?? e;
    const dx = p.clientX - pullStart.current.x;
    const dy = p.clientY - pullStart.current.y;
    if (dy > PULL_PX && dy > Math.abs(dx) * 1.2) {
      pullStart.current = null;
      onNavigateResults?.();
    }
  };

  const onPullTouchEnd = () => {
    pullStart.current = null;
  };

  if (!current) {
    return (
      <div className="end-state">
        <div className="emoji">🐾</div>
        <h2>You&apos;ve met everyone!</h2>
        <p>
          You&apos;ve voted on every shelter pal. See how others feel — swipe down or open the
          Results tab.
        </p>
        <button type="button" className="primary" onClick={() => onNavigateResults?.()}>
          See community results
        </button>
      </div>
    );
  }

  const flyClass =
    flyChoice === 'yes' ? 'fly-out-right' : flyChoice === 'no' ? 'fly-out-left' : '';

  return (
    <>
      <div
        className="deck-area"
        onTouchStart={onPullTouchStart}
        onTouchMove={onPullTouchMove}
        onTouchEnd={onPullTouchEnd}
        onPointerDown={onPullTouchStart}
        onPointerMove={onPullTouchMove}
        onPointerUp={onPullTouchEnd}
        onPointerCancel={onPullTouchEnd}
      >
        <div className="card-stack">
          {next && <SwipeCard key={next.id} item={next} active={false} onSwipe={() => {}} />}
          <SwipeCard
            key={current.id}
            item={current}
            active={!animating}
            onSwipe={commitVote}
            className={flyClass}
          />
        </div>
      </div>

      <div className="action-row">
        <button
          type="button"
          className="vote-btn no"
          aria-label="Pass"
          disabled={animating}
          onClick={() => commitVote('no')}
        >
          ✕
        </button>
        <button
          type="button"
          className="undo-btn"
          disabled={!lastVote || animating}
          onClick={handleUndo}
        >
          Undo
        </button>
        <button
          type="button"
          className="vote-btn yes"
          aria-label="Adopt"
          disabled={animating}
          onClick={() => commitVote('yes')}
        >
          ♥
        </button>
      </div>

      <p className="pull-hint">
        Progress {progress} · <kbd>Swipe down ↓</kbd> for Results
      </p>
    </>
  );
}
