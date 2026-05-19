import { useMemo } from 'react';
import { handleImageError } from '../lib/petImage.js';

const SORT_LABELS = {
  'most-loved': 'Most loved (yes %)',
  'most-hated': 'Needs love (yes % ↑)',
  'most-divisive': 'Most divisive (≈50/50)',
  'most-voted': 'Most voters',
  'most-skipped': 'No votes yet first',
};

const FILTER_LABELS = {
  all: 'All breeds',
  'has-votes': 'Has community votes',
  'no-votes': 'Not voted yet (anyone)',
  'my-yes': 'You said adopt',
  'my-no': 'You passed',
};

export default function ResultsPanel({
  results,
  loading,
  sort,
  filter,
  onSortChange,
  onFilterChange,
  pollCount,
}) {
  const rows = useMemo(() => results ?? [], [results]);

  return (
    <div className="results-panel">
      <div className="results-toolbar results-toolbar-stacked">
        <div className="toolbar-row">
          <span className="live-dot" title={`Live updates (${pollCount} polls)`} />
          <select value={sort} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort results">
            {Object.entries(SORT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <div className="toolbar-row">
          <select value={filter} onChange={(e) => onFilterChange(e.target.value)} aria-label="Filter results">
            {Object.entries(FILTER_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>
      <p className="results-explainer">
        Totals are from <strong>unique voters</strong> (one vote per browser). &quot;2 voters&quot; means two
        different sessions — not you voting twice.
      </p>
      <div className="results-list" role="list">
        {loading && rows.length === 0 && <div className="loading-screen">Loading community picks…</div>}
        {!loading && rows.length === 0 && <div className="loading-screen">No pets match this filter.</div>}
        {rows.map((r, i) => {
          const voters = r.voterCount ?? r.yesCount + r.noCount;
          const yesPct = voters > 0 ? Math.round((r.yesCount / voters) * 100) : 0;
          const noPct = 100 - yesPct;
          return (
            <div key={r.id} className="result-row" role="listitem">
              <span className="rank">#{i + 1}</span>
              <div className="thumb">
                <img
                  src={r.imageUrl}
                  alt={r.label}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImageError(e, r)}
                />
              </div>
              <div className="info">
                <strong>{r.label}</strong>
                <span className="species-tag">{r.species}</span>
                <div className="bar-wrap" aria-hidden>
                  <div style={{ width: `${yesPct}%` }} className="yes-part" />
                  <div style={{ width: `${noPct}%` }} className="no-part" />
                </div>
                <div className="vote-meta">
                  {voters === 0 ? (
                    'No community votes yet'
                  ) : (
                    <>
                      <strong>{voters}</strong> voter{voters === 1 ? '' : 's'} · {r.yesCount} adopt ·{' '}
                      {r.noCount} pass
                    </>
                  )}
                  {r.yourVote && (
                    <span className={`your-vote your-vote-${r.yourVote}`}>
                      · You: {r.yourVote === 'yes' ? 'adopt' : 'pass'}
                    </span>
                  )}
                </div>
              </div>
              <span className="pct">{voters ? `${yesPct}%` : '—'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
