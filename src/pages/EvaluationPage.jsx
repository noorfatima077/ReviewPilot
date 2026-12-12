import React, { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { MetricCard } from '../components/common/MetricCard';
import { ComparisonProgressCard } from '../components/charts/ComparisonProgressCard';
import { AccuracyTrendChart } from '../components/charts/AccuracyTrendChart';
import { reviewPilotService } from '../services/reviewPilotService';

const TIME_RANGES = [
  { key: '7d', label: '7 days' },
  { key: '30d', label: '30 days' },
  { key: '90d', label: '90 days' },
];

export function EvaluationPage() {
  const [rangeKey, setRangeKey] = useState('30d');
  const evaluation = reviewPilotService.getEvaluation(rangeKey);

  return (
    <AppShell title="Evaluation">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-lg text-dark-text dark:text-cream">
              Reviewer Accuracy &amp; Comparison
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-cream/85 dark:bg-deep-forest/70 border border-muted-beige dark:border-white/15 font-label text-label-sm text-light-on-surface-variant dark:text-soft-sage">
              Demonstration Data
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-muted-beige">
            Illustrative comparison of AI-only review vs. combined AI + SonarQube static analysis.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {TIME_RANGES.map((range) => {
            const active = rangeKey === range.key;
            return (
              <button
                key={range.key}
                type="button"
                onClick={() => setRangeKey(range.key)}
                className={
                  active
                    ? 'px-3.5 py-1.5 rounded bg-deep-forest dark:bg-warm-beige text-cream dark:text-dark-text font-label text-label-sm shadow-sm'
                    : 'px-3.5 py-1.5 rounded bg-cream/80 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige/60 dark:border-white/15 font-label text-label-sm text-dark-text dark:text-cream hover:opacity-90'
                }
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Floating Glassmorphism Summary Cards */}
      <section
        aria-label="Evaluation summary metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
      >
        {evaluation.metrics.map((metric) => (
          <MetricCard key={metric.id} {...metric} />
        ))}
      </section>

      {/* Dark Green Chart Backgrounds with Sage & Beige Accents */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <ComparisonProgressCard
          subtitle={evaluation.defectsSubtitle}
          comparisons={evaluation.comparisons}
        />
        <AccuracyTrendChart liftLabel={evaluation.liftLabel} trend={evaluation.trend} />
      </section>

      {/* Test Sample Summaries */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-headline text-headline-md text-dark-text dark:text-cream">
            Test Sample Summaries (Demonstration)
          </h3>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-muted-beige">
            Static illustrative benchmark cases
          </span>
        </div>

        <div className="w-full overflow-x-auto bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead className="bg-warm-beige border-b border-sand">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-label text-label-sm text-dark-text">
                  Test Sample
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-sm text-dark-text">
                  Repository
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-sm text-dark-text">
                  AI Only
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-sm text-dark-text">
                  AI + SonarQube
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-sm text-dark-text">
                  Outcome
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-label-sm text-dark-text">
                  Summary
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {evaluation.testSamples.map((sample) => (
                <tr key={sample.id} className="hover:bg-warm-beige/60 transition-colors">
                  <td className="px-5 py-3.5 font-body text-body-md font-medium text-dark-text whitespace-nowrap">
                    {sample.suite}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                    {sample.repository}
                  </td>
                  <td className="px-5 py-3.5 font-label text-label-sm text-dark-text whitespace-nowrap">
                    {sample.aiOnlyResult}
                  </td>
                  <td className="px-5 py-3.5 font-label text-label-sm text-light-success whitespace-nowrap">
                    {sample.combinedResult}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-light-success-container text-light-on-success-container font-label text-label-sm">
                      {sample.outcome}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-body text-body-sm text-light-on-surface-variant">
                    {sample.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
