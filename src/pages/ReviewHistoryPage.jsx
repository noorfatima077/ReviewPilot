import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { PullRequestTable } from '../components/tables/PullRequestTable';
import { reviewPilotService } from '../services/reviewPilotService';

const PAGE_SIZE = 4;

export function ReviewHistoryPage() {
  const historyRows = reviewPilotService.getReviewHistory();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRepo, setSelectedRepo] = useState('All repositories');
  const [selectedStatus, setSelectedStatus] = useState('All statuses');
  const [selectedDateWindow, setSelectedDateWindow] = useState('All dates');
  const [page, setPage] = useState(1);

  const repositoryOptions = useMemo(() => {
    const unique = Array.from(new Set(historyRows.map((row) => row.repository)));
    return ['All repositories', ...unique];
  }, [historyRows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return historyRows.filter((row) => {
      const matchesQuery =
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.number.toLowerCase().includes(q) ||
        row.repository.toLowerCase().includes(q) ||
        (row.summary && row.summary.toLowerCase().includes(q));
      const matchesRepo =
        selectedRepo === 'All repositories' || row.repository === selectedRepo;
      const matchesStatus =
        selectedStatus === 'All statuses' || row.status === selectedStatus;
      const matchesDate =
        selectedDateWindow === 'All dates' ||
        (selectedDateWindow === 'Last 7 days' && row.dateWindow === '7d') ||
        (selectedDateWindow === 'Last 30 days' &&
          (row.dateWindow === '7d' || row.dateWindow === '30d')) ||
        (selectedDateWindow === 'Older' && row.dateWindow === 'older');
      return matchesQuery && matchesRepo && matchesStatus && matchesDate;
    });
  }, [historyRows, searchQuery, selectedRepo, selectedStatus, selectedDateWindow]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedRows = filteredRows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <AppShell title="Review History">
      <section className="flex flex-col gap-1">
        <h2 className="font-headline text-headline-lg text-dark-text dark:text-cream">
          Completed &amp; Archived Reviews
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-muted-beige">
          Search and filter sample historical pull request audits across your organization.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="md:col-span-2 relative">
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-muted-beige pointer-events-none"
          >
            <Search className="w-4 h-4" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by PR title, #number, or summary..."
            className="w-full pl-9 pr-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream placeholder:text-light-on-surface-variant dark:placeholder:text-muted-beige font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
          />
        </div>
        <select
          aria-label="Filter by repository"
          value={selectedRepo}
          onChange={(e) => {
            setSelectedRepo(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
        >
          {repositoryOptions.map((repo) => (
            <option key={repo}>{repo}</option>
          ))}
        </select>
        <select
          aria-label="Filter by status"
          value={selectedStatus}
          onChange={(e) => {
            setSelectedStatus(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
        >
          <option>All statuses</option>
          <option>Completed</option>
          <option>Issues Found</option>
          <option>Failed</option>
        </select>
        <select
          aria-label="Filter by date range"
          value={selectedDateWindow}
          onChange={(e) => {
            setSelectedDateWindow(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
        >
          <option>All dates</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Older</option>
        </select>
      </section>

      <section>
        <PullRequestTable rows={pagedRows} variant="history" />

        <div className="mt-4 flex items-center justify-between text-light-on-surface-variant dark:text-muted-beige">
          <span className="font-body text-body-sm tabular-nums">
            Showing {pagedRows.length} of {filteredRows.length} archived sample reviews
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className={`px-3.5 py-1.5 rounded border border-muted-beige dark:border-white/15 font-label text-label-sm ${
                safePage <= 1
                  ? 'bg-cream/60 dark:bg-deep-forest/50 text-dark-text dark:text-muted-beige cursor-not-allowed'
                  : 'bg-cream dark:bg-deep-forest/75 text-dark-text dark:text-cream hover:opacity-90'
              }`}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className={`px-3.5 py-1.5 rounded border border-muted-beige dark:border-white/15 font-label text-label-sm ${
                safePage >= totalPages
                  ? 'bg-cream/60 dark:bg-deep-forest/50 text-dark-text dark:text-muted-beige cursor-not-allowed'
                  : 'bg-cream dark:bg-deep-forest/75 text-dark-text dark:text-cream hover:opacity-90'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
