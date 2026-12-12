import React from 'react';

export function ComparisonProgressCard({ subtitle, comparisons }) {
  return (
    <article className="h-full bg-deep-forest/95 dark:bg-deep-forest/75 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col justify-between gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-title text-title-md text-cream">AI vs. Combined AI + SonarQube</h3>
          <p className="font-body text-body-sm text-muted-beige">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-warm-beige" />
            <span className="font-label text-label-sm text-muted-beige">AI Only</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-soft-sage" />
            <span className="font-label text-label-sm text-cream">AI + SonarQube</span>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-5 pt-2">
        {comparisons.map((row) => (
          <div key={row.label} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-cream">{row.label}</span>
              <span className="font-mono text-mono-sm text-muted-beige tabular-nums">
                {row.summary}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="w-full h-3 rounded-full bg-dark-green/70 overflow-hidden">
                <div
                  className="h-full bg-warm-beige rounded-full transition-all duration-surface-enter"
                  style={{ width: `${row.aiPercent}%` }}
                />
              </div>
              <div className="w-full h-3 rounded-full bg-dark-green/70 overflow-hidden">
                <div
                  className="h-full bg-soft-sage rounded-full transition-all duration-surface-enter"
                  style={{ width: `${row.combinedPercent}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
