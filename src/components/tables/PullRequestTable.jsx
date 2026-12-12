import React from 'react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../common/StatusBadge';

export function PullRequestTable({
  rows,
  variant = 'dashboard', // 'dashboard' | 'reviews' | 'history'
  emptyMessage = 'No pull requests match the current filter.',
}) {
  const showAuthor = variant === 'dashboard' || variant === 'reviews';
  const showDate = variant === 'dashboard' || variant === 'reviews' || variant === 'history';
  const isCompactHistory = variant === 'history';
  const cellPadding = variant === 'reviews' ? 'px-4 py-3.5' : 'px-5 py-3.5';

  const colCount = variant === 'history' ? 6 : 7;

  return (
    <div className="w-full overflow-x-auto bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg shadow-xl">
      <table className="w-full text-left border-collapse">
        <thead className="bg-warm-beige border-b border-sand">
          <tr>
            <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
              {isCompactHistory ? 'PR & Summary' : variant === 'reviews' ? 'PR' : 'Pull Request'}
            </th>
            <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
              Repository
            </th>
            {showAuthor ? (
              <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
                Author
              </th>
            ) : null}
            {isCompactHistory ? (
              <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
                Date
              </th>
            ) : null}
            {variant === 'dashboard' ? (
              <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
                Issues
              </th>
            ) : null}
            <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
              {variant === 'reviews' ? 'Review Status' : 'Status'}
            </th>
            {variant !== 'dashboard' ? (
              <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
                Issues Detected
              </th>
            ) : null}
            {(variant === 'dashboard' || variant === 'reviews') && showDate ? (
              <th scope="col" className={`${cellPadding} font-label text-label-sm text-dark-text`}>
                {variant === 'reviews' ? 'Review Date' : 'Date'}
              </th>
            ) : null}
            <th
              scope="col"
              className={`${cellPadding} text-right font-label text-label-sm text-dark-text`}
            >
              View Details
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-sand">
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={colCount}
                className="px-5 py-8 text-center font-body text-body-sm text-light-on-surface-variant"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-warm-beige/60 transition-colors duration-state-change"
              >
                <td className={cellPadding}>
                  {isCompactHistory ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-body-md text-dark-text font-medium">
                        {row.number} • {row.title}
                      </span>
                      {row.summary ? (
                        <span className="font-body text-body-sm text-light-on-surface-variant line-clamp-1">
                          {row.summary}
                        </span>
                      ) : null}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {row.number}
                      </span>
                      <span className="font-body text-body-md text-dark-text font-medium">
                        {row.title}
                      </span>
                    </div>
                  )}
                </td>
                <td
                  className={`${cellPadding} font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap`}
                >
                  {row.repository}
                </td>
                {showAuthor ? (
                  <td
                    className={`${cellPadding} font-body text-body-sm text-light-on-surface-variant whitespace-nowrap`}
                  >
                    {row.author}
                  </td>
                ) : null}
                {isCompactHistory ? (
                  <td
                    className={`${cellPadding} font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap`}
                  >
                    {row.date}
                  </td>
                ) : null}
                {variant === 'dashboard' ? (
                  <td
                    className={`${cellPadding} font-body text-body-sm tabular-nums whitespace-nowrap ${
                      row.issuesCount === 0 || row.issuesCount === null
                        ? 'text-light-on-surface-variant'
                        : 'text-dark-text'
                    }`}
                  >
                    {row.issuesLabel}
                  </td>
                ) : null}
                <td className={cellPadding}>
                  <StatusBadge label={row.status} showDot={!isCompactHistory} />
                </td>
                {variant !== 'dashboard' ? (
                  <td
                    className={`${cellPadding} font-body text-body-sm tabular-nums whitespace-nowrap ${
                      row.issuesCount === 0 || row.issuesCount === null
                        ? 'text-light-on-surface-variant'
                        : 'text-dark-text'
                    }`}
                  >
                    {variant === 'reviews' && row.issuesCount === null ? '—' : row.issuesLabel}
                  </td>
                ) : null}
                {(variant === 'dashboard' || variant === 'reviews') && showDate ? (
                  <td
                    className={`${cellPadding} font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap`}
                  >
                    {row.reviewDate}
                  </td>
                ) : null}
                <td className={`${cellPadding} text-right whitespace-nowrap`}>
                  <Link
                    to={`/reviews/${row.id}`}
                    className="inline-block px-3 py-1.5 rounded border border-muted-beige bg-warm-beige font-label text-label-sm text-dark-text hover:bg-sand transition-colors duration-state-change"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
