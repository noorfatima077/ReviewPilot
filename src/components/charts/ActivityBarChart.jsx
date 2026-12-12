import React from 'react';

export function ActivityBarChart({ data }) {
  return (
    <article className="xl:col-span-2 bg-deep-forest/95 dark:bg-deep-forest/75 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col justify-between gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-title text-title-md text-cream">
            Code Quality &amp; Review Activity
          </h3>
          <p className="font-body text-body-sm text-muted-beige">
            Pull requests reviewed vs. issues flagged over the past 7 days
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-soft-sage" />
            <span className="font-label text-label-sm text-cream">PRs Reviewed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-warm-beige" />
            <span className="font-label text-label-sm text-muted-beige">Issues Flagged</span>
          </div>
        </div>
      </header>

      <div className="w-full pt-2">
        <div className="grid grid-cols-7 gap-3 items-end h-48 border-b border-white/15 pb-3">
          {data.map((day) => (
            <div key={day.label} className="flex flex-col items-center justify-end h-full group">
              <div
                className="w-full max-w-[36px] flex items-end justify-center gap-1 h-40"
                title={`${day.label}: ${day.prsReviewed} PRs reviewed, ${day.issuesFlagged} issues flagged`}
              >
                <div
                  className="w-3.5 bg-soft-sage rounded-t-sm transition-all duration-state-change group-hover:opacity-90"
                  style={{ height: `${day.prsReviewed}%` }}
                />
                <div
                  className="w-3.5 bg-warm-beige rounded-t-sm transition-all duration-state-change group-hover:opacity-90"
                  style={{ height: `${day.issuesFlagged}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-3 pt-2 text-center">
          {data.map((day) => (
            <span
              key={day.label}
              className={`font-label text-label-sm ${
                day.isToday ? 'text-cream' : 'text-muted-beige'
              }`}
            >
              {day.label}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
