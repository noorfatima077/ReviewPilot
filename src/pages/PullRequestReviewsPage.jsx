import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { PullRequestTable } from '../components/tables/PullRequestTable';
import { reviewPilotService } from '../services/reviewPilotService';

const STATUS_TABS = ['All', 'Issues Found', 'In Progress', 'Completed', 'Failed'];

export function PullRequestReviewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const reviews = reviewPilotService.getPullRequestReviews();

  const initialRepo = searchParams.get('repo') || 'All repositories';
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedRepo, setSelectedRepo] = useState(initialRepo);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramRepo = searchParams.get('repo');
    if (paramRepo) {
      setSelectedRepo(paramRepo);
    }
  }, [searchParams]);

  const repositoryOptions = useMemo(() => {
    const unique = Array.from(new Set(reviews.map((r) => r.repository)));
    return ['All repositories', ...unique];
  }, [reviews]);

  const statusCounts = useMemo(() => {
    const counts = { All: reviews.length };
    for (const status of STATUS_TABS.slice(1)) {
      counts[status] = reviews.filter((r) => r.status === status).length;
    }
    return counts;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((review) => {
      const matchesStatus = selectedStatus === 'All' || review.status === selectedStatus;
      const matchesRepo =
        selectedRepo === 'All repositories' || review.repository === selectedRepo;
      const matchesQuery =
        !q ||
        review.number.toLowerCase().includes(q) ||
        review.title.toLowerCase().includes(q) ||
        review.repository.toLowerCase().includes(q) ||
        review.author.toLowerCase().includes(q);
      return matchesStatus && matchesRepo && matchesQuery;
    });
  }, [reviews, selectedStatus, selectedRepo, searchQuery]);

  const handleRepoChange = (value) => {
    setSelectedRepo(value);
    if (value === 'All repositories') {
      searchParams.delete('repo');
    } else {
      searchParams.set('repo', value);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <AppShell title="Pull Request Reviews">
      <section className="flex flex-col gap-1">
        <h2 className="font-headline text-headline-lg text-dark-text dark:text-cream">
          Active Pull Request Reviews
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-muted-beige">
          Demo AI (DeepSeek) and SonarQube pull request review queue across sample repositories.
        </p>
      </section>

      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_TABS.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={
                  active
                    ? 'px-3.5 py-1.5 rounded bg-deep-forest dark:bg-warm-beige text-cream dark:text-dark-text font-label text-label-sm shadow-sm'
                    : 'px-3.5 py-1.5 rounded bg-cream/80 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige/60 dark:border-white/15 text-dark-text dark:text-cream font-label text-label-sm hover:opacity-90'
                }
              >
                {status} ({statusCounts[status] ?? 0})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <select
            aria-label="Filter by repository"
            value={selectedRepo}
            onChange={(e) => handleRepoChange(e.target.value)}
            className="px-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
          >
            {repositoryOptions.map((repo) => (
              <option key={repo}>{repo}</option>
            ))}
          </select>

          <div className="relative w-full sm:w-64">
            <span
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-muted-beige pointer-events-none"
            >
              <Search className="w-4 h-4" />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by PR # or title..."
              className="w-full pl-9 pr-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream placeholder:text-light-on-surface-variant dark:placeholder:text-muted-beige font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
            />
          </div>
        </div>
      </section>

      <section>
        <PullRequestTable rows={filteredReviews} variant="reviews" />
      </section>
    </AppShell>
  );
}
