import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  GitBranch,
  RotateCw,
  ScanLine,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { StatusBadge } from '../components/common/StatusBadge';
import { ToastBanner } from '../components/common/ToastBanner';
import { reviewPilotService } from '../services/reviewPilotService';

const QUALITY_GATE_STYLES = {
  warning: 'bg-dark-warning-container text-dark-on-warning-container',
  success: 'bg-dark-success-container text-dark-on-success-container',
  error: 'bg-dark-error-container text-dark-on-error-container',
  info: 'bg-dark-info-container text-dark-on-info-container',
};

const SEVERITY_FILTERS = ['All', 'Critical', 'High', 'Medium', 'Low'];

function renderDescriptionParts(parts) {
  return parts.map((part, idx) =>
    typeof part === 'string' ? (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ) : (
      <code key={idx} className="font-mono text-mono-sm text-dark-text">
        {part.code}
      </code>
    )
  );
}

export function ReviewDetailsPage() {
  const { id } = useParams();
  const review = reviewPilotService.getReviewById(id || '482');
  const [copiedId, setCopiedId] = useState(null);
  const [severityFilter, setSeverityFilter] = useState('All');
  const [toast, setToast] = useState('');

  const handleCopyPatch = async (issue) => {
    const text = issue.patch.map((p) => p.line).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(issue.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setToast('Clipboard permission unavailable; copy the patch directly from the code block.');
    }
  };

  const visibleIssues = useMemo(() => {
    if (severityFilter === 'All') return review.issues;
    return review.issues.filter((issue) => issue.severity === severityFilter);
  }, [review.issues, severityFilter]);

  const detailedIssues = visibleIssues.filter(
    (issue) => issue.severity === 'Critical' || issue.severity === 'High'
  );
  const compactIssues = visibleIssues.filter(
    (issue) => issue.severity === 'Medium' || issue.severity === 'Low'
  );

  return (
    <AppShell
      breadcrumb={{
        to: '/reviews',
        parentLabel: 'Reviews',
        currentLabel: `PR ${review.number}`,
      }}
    >
      {/* Warm Cream PR Summary Card */}
      <section className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge label={review.status} />
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {review.repository}
              </span>
              <span className="text-light-on-surface-variant">•</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Opened by {review.author} • {review.reviewDate}
              </span>
              <span className="px-2 py-0.5 rounded bg-warm-beige border border-muted-beige font-label text-label-sm text-light-on-surface-variant">
                Illustrative Demo Results
              </span>
            </div>
            <h2 className="font-headline text-headline-lg text-dark-text">{review.title}</h2>
            <div className="flex flex-wrap items-center gap-2 text-light-on-surface-variant">
              <GitBranch className="w-4 h-4 shrink-0" aria-hidden="true" />
              <code className="px-2 py-0.5 rounded-sm bg-warm-beige font-mono text-mono-sm text-dark-text">
                {review.sourceBranch}
              </code>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <code className="px-2 py-0.5 rounded-sm bg-warm-beige font-mono text-mono-sm text-dark-text">
                {review.targetBranch}
              </code>
              <span className="ml-2 font-mono text-mono-sm tabular-nums">
                Commit {review.commitHash}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setToast(
                  `GitHub Pull Request link for ${review.repository} ${review.number} will open live PRs after backend GitHub App integration.`
                )
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-muted-beige bg-warm-beige text-dark-text font-label text-label-sm hover:bg-sand transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Open in GitHub</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setToast(
                  `Re-running DeepSeek AI + SonarQube analysis on PR ${review.number} requires ASP.NET Core backend integration.`
                )
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-deep-forest text-cream font-label text-label-sm hover:opacity-90 transition-opacity"
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
              <span>Re-run Review</span>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-sand">
          <h3 className="font-label text-label-lg text-dark-text mb-1.5">
            Overall Review Summary
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            {review.summary}
          </p>
        </div>
      </section>

      {/* Clearly Separated AI Review Findings vs SonarQube Findings */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        <article className="h-full bg-deep-forest/90 dark:bg-deep-forest/70 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-soft-sage" aria-hidden="true" />
              <h3 className="font-title text-title-md text-cream">
                AI Review Findings (DeepSeek Demo)
              </h3>
            </div>
            <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-white/10 text-cream border border-white/15">
              {review.aiSummary.findingsLabel}
            </span>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {review.aiSummary.cards.map((card) => (
              <div
                key={card.label}
                className="p-3.5 rounded-sm bg-dark-green/60 border border-white/10"
              >
                <p className="font-label text-label-sm text-muted-beige">{card.label}</p>
                <p
                  className={`font-title text-title-md tabular-nums mt-0.5 ${
                    card.accent ? 'text-soft-sage' : 'text-cream'
                  }`}
                >
                  {card.value}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className="h-full bg-deep-forest/90 dark:bg-deep-forest/70 backdrop-blur-md border border-white/15 rounded-lg p-6 shadow-xl text-cream flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-soft-sage" aria-hidden="true" />
              <h3 className="font-title text-title-md text-cream">
                SonarQube Findings (Static Analysis Demo)
              </h3>
            </div>
            <span
              className={`font-label text-label-sm px-2.5 py-0.5 rounded-full ${
                QUALITY_GATE_STYLES[review.sonarSummary.qualityGateTone] ||
                QUALITY_GATE_STYLES.warning
              }`}
            >
              Quality Gate: {review.sonarSummary.qualityGate}
            </span>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {review.sonarSummary.cards.map((card) => (
              <div
                key={card.label}
                className="p-3.5 rounded-sm bg-dark-green/60 border border-white/10"
              >
                <p className="font-label text-label-sm text-muted-beige">{card.label}</p>
                <p
                  className={`font-title text-title-md tabular-nums mt-0.5 ${
                    card.accent ? 'text-soft-sage' : 'text-cream'
                  }`}
                >
                  {card.value}
                </p>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Issues Grouped & Filterable by Severity */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-headline text-headline-md text-dark-text dark:text-cream">
            Detected Issues by Severity
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {SEVERITY_FILTERS.map((level) => {
              const active = severityFilter === level;
              const count =
                level === 'All'
                  ? review.issues.length
                  : review.severityCounts[level.toLowerCase()] ?? 0;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSeverityFilter(level)}
                  className={
                    active
                      ? 'px-3 py-1 rounded-full bg-deep-forest dark:bg-warm-beige text-cream dark:text-dark-text font-label text-label-sm tabular-nums shadow-sm'
                      : 'px-3 py-1 rounded-full bg-cream/85 dark:bg-deep-forest/65 border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-label text-label-sm tabular-nums hover:opacity-90'
                  }
                >
                  {level} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {visibleIssues.length === 0 ? (
          <article className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl">
            <p className="font-body text-body-md text-light-on-surface-variant">
              {review.status === 'In Progress'
                ? 'Analysis is simulated as in progress. Sample findings will appear once analysis completes.'
                : 'No issues match the selected severity level.'}
            </p>
          </article>
        ) : (
          <>
            {detailedIssues.map((issue) => (
              <article
                key={issue.id}
                className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg overflow-hidden shadow-xl"
              >
                <header className="px-5 py-4 bg-warm-beige border-b border-sand flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <StatusBadge label={issue.severity} showDot={false} />
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {issue.source}
                    </span>
                    <h4 className="font-title text-title-md text-dark-text">{issue.title}</h4>
                  </div>
                  <code className="font-mono text-mono-sm text-dark-text tabular-nums">
                    {issue.location}
                  </code>
                </header>
                <div className="p-5 flex flex-col gap-4">
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {renderDescriptionParts(issue.descriptionParts)}
                  </p>

                  {issue.suggestedFixNote ? (
                    <p className="font-body text-body-sm text-dark-text bg-warm-beige/70 border border-sand rounded px-3.5 py-2">
                      <strong className="font-medium">Suggested fix:</strong>{' '}
                      {issue.suggestedFixNote}
                    </p>
                  ) : null}

                  {issue.patch ? (
                    <div className="rounded border border-deep-forest/20 overflow-hidden">
                      <div className="px-4 py-2 bg-warm-beige border-b border-sand flex items-center justify-between">
                        <span className="font-label text-label-sm text-dark-text">
                          Code Diff &amp; Suggested Fix
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyPatch(issue)}
                          className="inline-flex items-center gap-1.5 font-label text-label-sm text-deep-forest hover:underline"
                        >
                          {copiedId === issue.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy patch</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto font-mono text-mono-sm leading-relaxed bg-dark-sidebar text-cream">
                        <code>
                          {issue.patch.map((entry, idx) => (
                            <span
                              key={idx}
                              className={`flex items-start gap-4 ${
                                entry.type === 'remove' ? 'text-dark-error' : 'text-soft-sage'
                              }`}
                            >
                              <span className="select-none text-muted-beige/60 w-6 text-right shrink-0 tabular-nums">
                                {entry.lineNo}
                              </span>
                              <span>{entry.line}</span>
                            </span>
                          ))}
                        </code>
                      </pre>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}

            {compactIssues.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {compactIssues.map((issue) => (
                  <article
                    key={issue.id}
                    className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-5 shadow-xl flex flex-col gap-2.5"
                  >
                    <header className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <StatusBadge label={issue.severity} showDot={false} />
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {issue.source}
                        </span>
                      </div>
                      <code className="font-mono text-mono-sm text-dark-text tabular-nums">
                        {issue.location}
                      </code>
                    </header>
                    <h4 className="font-title text-title-md text-dark-text">{issue.title}</h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {renderDescriptionParts(issue.descriptionParts)}
                    </p>
                    {issue.suggestedFixNote ? (
                      <p className="font-body text-body-sm text-dark-text bg-warm-beige/70 border border-sand rounded px-3 py-1.5">
                        <strong className="font-medium">Suggested fix:</strong>{' '}
                        {issue.suggestedFixNote}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </>
        )}
      </section>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </AppShell>
  );
}
