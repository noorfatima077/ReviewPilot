import React from 'react';

export function AccuracyTrendChart({ liftLabel, trend }) {
  return (
    <article className="h-full bg-deep-forest/95 dark:bg-deep-forest/75 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col justify-between gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-title text-title-md text-cream">Review Accuracy Trend</h3>
          <p className="font-body text-body-sm text-muted-beige text-balance">
            Weekly accuracy comparison across the selected window
          </p>
        </div>
        <span className="font-label text-label-sm text-soft-sage tabular-nums">{liftLabel}</span>
      </header>

      <div className="w-full pt-2">
        <div className="grid grid-cols-4 gap-4 items-end h-48 border-b border-white/15 pb-3">
          {trend.map((bucket) => (
            <div
              key={bucket.label}
              className="flex flex-col items-center justify-end h-full"
              title={`${bucket.label}: AI ${bucket.ai}% • Combined ${bucket.combined}%`}
            >
              <div className="w-full flex items-end justify-center gap-2 h-40">
                <div
                  className="w-5 bg-warm-beige rounded-t-sm transition-all duration-surface-enter"
                  style={{ height: `${bucket.ai}%` }}
                />
                <div
                  className="w-5 bg-soft-sage rounded-t-sm transition-all duration-surface-enter"
                  style={{ height: `${bucket.combined}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-4 pt-2 text-center">
          {trend.map((bucket, idx) => (
            <span
              key={bucket.label}
              className={`font-label text-label-sm ${
                idx === trend.length - 1 ? 'text-cream' : 'text-muted-beige'
              }`}
            >
              {bucket.label}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
