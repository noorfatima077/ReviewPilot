import React from 'react';

export function StatusDistributionCard({ items }) {
  const total = items.reduce((acc, item) => acc + item.count, 0);

  return (
    <article className="bg-deep-forest/95 dark:bg-deep-forest/75 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col justify-between gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-title text-title-md text-cream">Review Status Distribution</h3>
          <p className="font-body text-body-sm text-muted-beige">
            Outcome breakdown across {total.toLocaleString()} demo reviews
          </p>
        </div>
        <span className="font-mono text-mono-sm text-soft-sage tabular-nums">100%</span>
      </header>

      <div className="w-full h-4 rounded-full bg-dark-green/80 overflow-hidden flex">
        {items.map((item) => (
          <div
            key={item.label}
            className={`${item.barClass} h-full transition-all duration-surface-enter`}
            style={{ width: `${item.percent}%` }}
            title={`${item.label}: ${item.count} (${item.percent}%)`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        {items.map((item) => (
          <div
            key={item.label}
            className="p-3 rounded-sm bg-dark-green/60 border border-white/10 flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${item.barClass}`} />
              <span className="font-label text-label-sm text-cream truncate">{item.label}</span>
            </div>
            <span className="font-mono text-mono-sm text-muted-beige tabular-nums shrink-0">
              {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
