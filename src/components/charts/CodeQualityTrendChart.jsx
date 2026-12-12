import React from 'react';

export function CodeQualityTrendChart({ data }) {
  const width = 440;
  const height = 160;
  const padX = 24;
  const padY = 20;
  const minScore = 80;
  const maxScore = 100;

  const points = data.map((d, index) => {
    const x = padX + (index / Math.max(1, data.length - 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((d.score - minScore) / (maxScore - minScore)) * (height - padY * 2);
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${
    height - padY
  } L ${points[0].x.toFixed(1)} ${height - padY} Z`;

  return (
    <article className="bg-deep-forest/95 dark:bg-deep-forest/75 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col justify-between gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-title text-title-md text-cream">Code Quality Trend</h3>
          <p className="font-body text-body-sm text-muted-beige">
            Composite quality score across reviewed PRs (demo)
          </p>
        </div>
        <span className="font-label text-label-sm text-soft-sage tabular-nums">
          {data[data.length - 1]?.score}% today
        </span>
      </header>

      <div className="w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-40 overflow-visible"
          role="img"
          aria-label="Code Quality Trend line chart"
        >
          <defs>
            <linearGradient id="rpQualityArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#A3B18A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#A3B18A" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[85, 90, 95].map((tick) => {
            const y =
              height -
              padY -
              ((tick - minScore) / (maxScore - minScore)) * (height - padY * 2);
            return (
              <g key={tick}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.1)"
                  strokeDasharray="3 3"
                />
                <text
                  x={4}
                  y={y + 3}
                  fill="#C5B99F"
                  fontSize="10"
                  fontFamily="Spline Sans Mono, monospace"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#rpQualityArea)" />
          <path d={linePath} fill="none" stroke="#A3B18A" strokeWidth="2.5" strokeLinecap="round" />

          {points.map((p) => (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r="4" fill="#F1EBDD" stroke="#588157" strokeWidth="2">
                <title>{`${p.label}: ${p.score}% quality score`}</title>
              </circle>
            </g>
          ))}
        </svg>

        <div className="grid grid-cols-7 gap-2 pt-1 text-center">
          {data.map((d, idx) => (
            <span
              key={d.label}
              className={`font-label text-label-sm ${
                idx === data.length - 1 ? 'text-cream' : 'text-muted-beige'
              }`}
            >
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
