import { handleImageError } from '../lib/petImage.js';

export default function MatchesPanel({ matches, threshold, onThresholdChange }) {
  if (!matches?.length) {
    return (
      <div className="results-panel">
        <div className="matches-empty">
          <p>No community matches yet.</p>
          <p>Say yes to pals, then check back once others have voted too.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel">
      <div className="results-toolbar">
        <label
          htmlFor="match-threshold"
          style={{
            fontSize: '0.72rem',
            color: 'var(--muted)',
            flexShrink: 0,
          }}
        >
          Min yes %
        </label>
        <input
          id="match-threshold"
          type="range"
          min={50}
          max={95}
          value={Math.round(threshold * 100)}
          onChange={(e) => onThresholdChange(Number(e.target.value) / 100)}
          aria-label="Minimum community yes percentage"
          style={{ flex: 1 }}
        />
        <span style={{ fontSize: '0.8rem', fontWeight: 700, flexShrink: 0 }}>
          {Math.round(threshold * 100)}%
        </span>
      </div>
      <div className="results-list">
        {matches.map((m, i) => (
          <div key={m.id} className="result-row">
            <span className="rank">#{i + 1}</span>
            <div className="thumb">
              <img
                src={m.imageUrl}
                alt={m.label}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => handleImageError(e, m)}
              />
            </div>
            <div className="info">
              <strong>{m.label}</strong>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 4 }}>
                Crowd agrees: {(m.yesRate * 100).toFixed(0)}% yes across {m.totalVotes}{' '}
                votes
              </div>
            </div>
            <span className="pct" style={{ color: 'var(--accent)', width: 48 }}>
              ♥
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
