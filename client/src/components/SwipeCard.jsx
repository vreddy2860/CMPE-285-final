import { useRef } from 'react';
import { handleImageError } from '../lib/petImage.js';

const THRESHOLD = 0.28;

export default function SwipeCard({ item, active, style, className = '', onSwipe }) {
  const startRef = useRef(null);
  const cardRef = useRef(null);

  const resetCard = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--overlay', '0');
    el.dataset.dir = '';
  };

  const applyDrag = (dx, dy) => {
    const el = cardRef.current;
    if (!el) return;
    const rot = dx * 0.08;
    el.style.transform = `translate(${dx}px, ${dy * 0.15}px) rotate(${rot}deg)`;
    const w = el.offsetWidth || 320;
    const ratio = Math.min(1, Math.abs(dx) / (w * THRESHOLD));
    el.style.setProperty('--overlay', String(ratio));
    el.dataset.dir = ratio > 0.05 ? (dx > 0 ? 'yes' : 'no') : '';
  };

  const pointerDown = (e) => {
    if (!active) return;
    const point = e.touches ? e.touches[0] : e;
    startRef.current = { x: point.clientX, y: point.clientY };
    if (cardRef.current?.setPointerCapture && e.pointerId != null) {
      cardRef.current.setPointerCapture(e.pointerId);
    }
  };

  const pointerMove = (e) => {
    if (!active || !startRef.current) return;
    e.preventDefault?.();
    const point = e.touches ? e.touches[0] : e;
    const dx = point.clientX - startRef.current.x;
    const dy = point.clientY - startRef.current.y;
    applyDrag(dx, dy);
  };

  const pointerUp = (e) => {
    if (!active || !startRef.current) return;
    const point = e.changedTouches ? e.changedTouches[0] : e;
    const dx = point.clientX - startRef.current.x;
    const w = cardRef.current?.offsetWidth || 320;
    startRef.current = null;

    if (Math.abs(dx) > w * THRESHOLD) {
      onSwipe(dx > 0 ? 'yes' : 'no');
    } else {
      resetCard();
    }
  };

  return (
    <div
      ref={cardRef}
      className={`swipe-card ${active ? '' : 'behind'} ${className}`}
      style={style}
      onPointerDown={pointerDown}
      onPointerMove={pointerMove}
      onPointerUp={pointerUp}
      onPointerCancel={pointerUp}
      onTouchStart={pointerDown}
      onTouchMove={pointerMove}
      onTouchEnd={pointerUp}
    >
      <div className="card-media">
        <img
          src={item.imageUrl}
          alt={`${item.label}, ${item.species || 'pet'}`}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          draggable={false}
          onError={(e) => handleImageError(e, item)}
        />
        <div
          className="overlay swipe-card-overlay"
          aria-hidden
          style={{
            background:
              'linear-gradient(90deg, var(--no-dim) 0%, transparent 40%, transparent 60%, var(--yes-dim) 100%)',
          }}
        />
        <span className="stamp yes">ADOPT</span>
        <span className="stamp no">PASS</span>
      </div>
      <div className="card-body">
        {item.species && <span className="species-pill">{item.species}</span>}
        <h2>{item.label}</h2>
        <p>{item.description}</p>
      </div>
    </div>
  );
}
