import React from 'react';
import { Link } from 'react-router-dom';
import { GitBranch } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { MetricCard } from '../components/common/MetricCard';
import { ActivityBarChart } from '../components/charts/ActivityBarChart';
import { CodeQualityTrendChart } from '../components/charts/CodeQualityTrendChart';
import { StatusDistributionCard } from '../components/charts/StatusDistributionCard';
import { PullRequestTable } from '../components/tables/PullRequestTable';
import { useAuth } from '../context/AuthContext';
import { reviewPilotService } from '../services/reviewPilotService';

export function DashboardPage() {
  const { user } = useAuth();
  const {
    metrics,
    weeklyActivity,
    qualityTrend,
    statusDistribution,
    repositories,
    recentPullRequests,
  } = reviewPilotService.getDashboardSnapshot();

  return (
    <AppShell title="Dashboard">
      {/* Welcome Banner */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-lg text-dark-text dark:text-cream">
              Welcome back, {user?.firstName || 'Developer'}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-cream/85 dark:bg-deep-forest/70 border border-muted-beige dark:border-white/15 font-label text-label-sm text-light-on-surface-variant dark:text-soft-sage">
              Demonstration Data
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-muted-beige">
            Sample workspace summary: 28 pull requests analyzed across {repositories.length}{' '}
            connected demo repositories.
          </p>
        </div>
        <Link
          to="/repositories"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-deep-forest dark:bg-soft-sage text-cream dark:text-dark-green font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change shrink-0"
        >
          <GitBranch className="w-4 h-4" aria-hidden="true" />
          <span>Connect Repository</span>
        </Link>
      </section>

      {/* Four Floating Glassmorphism Metric Cards */}
      <section
        aria-label="Key review metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
      >
        {metrics.map((metric) => (
          <MetricCard key={metric.id} {...metric} />
        ))}
      </section>

      {/* Review Activity Chart (Dark Forest Glass) + Repository Activity (Warm Cream) */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
        <ActivityBarChart data={weeklyActivity} />

        {/* Warm Cream Repository Activity Panel */}
        <article className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-title text-title-md text-dark-text">Repository Activity</h3>
            <Link
              to="/repositories"
              className="font-label text-label-sm text-deep-forest hover:underline"
            >
              Manage all
            </Link>
          </header>

          <div className="flex flex-col divide-y divide-sand">
            {repositories.map((repo) => (
              <Link
                key={repo.id}
                to={`/reviews?repo=${encodeURIComponent(repo.slug)}`}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 hover:opacity-80 transition-opacity"
              >
                <div className="min-w-0">
                  <p className="font-mono text-mono-sm text-dark-text truncate">{repo.slug}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {repo.visibility} • {repo.prsThisWeek} PRs this week
                  </p>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full bg-light-success shrink-0"
                  title="Active"
                />
              </Link>
            ))}
          </div>
        </article>
      </section>

      {/* Code Quality Trend + Review Status Distribution */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <CodeQualityTrendChart data={qualityTrend} />
        <StatusDistributionCard items={statusDistribution} />
      </section>

      {/* Recent Pull Requests Table (Warm Cream Card) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-headline text-headline-md text-dark-text dark:text-cream">
            Recent Pull Requests
          </h3>
          <Link
            to="/reviews"
            className="font-label text-label-sm text-deep-forest dark:text-soft-sage hover:underline"
          >
            View all reviews
          </Link>
        </div>

        <PullRequestTable rows={recentPullRequests} variant="dashboard" />
      </section>
    </AppShell>
  );
}
