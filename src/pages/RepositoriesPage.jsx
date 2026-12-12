import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitBranch, Globe, Lock, Plus, Search, X } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { StatusBadge } from '../components/common/StatusBadge';
import { ToastBanner } from '../components/common/ToastBanner';
import { reviewPilotService } from '../services/reviewPilotService';

export function RepositoriesPage() {
  const [repositories, setRepositories] = useState(() => reviewPilotService.getRepositories());
  const [query, setQuery] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('All visibility');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [modalMode, setModalMode] = useState(null);
  const [newRepoSlug, setNewRepoSlug] = useState('');
  const [newRepoBranch, setNewRepoBranch] = useState('main');
  const [newRepoVisibility, setNewRepoVisibility] = useState('Private');
  const [toast, setToast] = useState('');

  const filteredRepositories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repositories.filter((repo) => {
      const matchesQuery =
        !q ||
        repo.slug.toLowerCase().includes(q) ||
        repo.owner.toLowerCase().includes(q) ||
        repo.defaultBranch.toLowerCase().includes(q);
      const matchesVisibility =
        visibilityFilter === 'All visibility' || repo.visibility === visibilityFilter;
      const matchesStatus = statusFilter === 'All statuses' || repo.status === statusFilter;
      return matchesQuery && matchesVisibility && matchesStatus;
    });
  }, [repositories, query, visibilityFilter, statusFilter]);

  const handleToggleAutoReview = (repoId) => {
    setRepositories((prev) => {
      const next = prev.map((repo) => {
        if (repo.id !== repoId) return repo;
        const nextEnabled = !repo.autoReviewEnabled;
        return {
          ...repo,
          autoReviewEnabled: nextEnabled,
          status: nextEnabled ? 'Connected' : 'Paused',
        };
      });
      reviewPilotService.saveRepositories(next);
      return next;
    });
    setToast(
      'Demo toggle saved in browser storage. Real GitHub webhook updates require ASP.NET Core backend integration.'
    );
  };

  const handleAddPreviewRepo = (e) => {
    e.preventDefault();
    const cleaned = newRepoSlug.trim();
    if (!cleaned || !cleaned.includes('/')) {
      setToast('Enter a valid owner/repository slug (for example: acme-corp/payments-worker).');
      return;
    }
    if (repositories.some((r) => r.slug.toLowerCase() === cleaned.toLowerCase())) {
      setToast(`${cleaned} is already in your demo repository list.`);
      return;
    }
    const owner = cleaned.split('/')[0];
    const nextRepo = {
      id: cleaned,
      slug: cleaned,
      owner,
      visibility: newRepoVisibility,
      status: 'Connected',
      prsThisWeek: 0,
      recentActivity: 'Demo repo added locally • Real GitHub sync requires backend integration',
      autoReviewEnabled: true,
      defaultBranch: newRepoBranch.trim() || 'main',
      sonarProjectKey: cleaned.replace('/', '_'),
    };
    setRepositories((prev) => {
      const next = [nextRepo, ...prev];
      reviewPilotService.saveRepositories(next);
      return next;
    });
    setNewRepoSlug('');
    setNewRepoBranch('main');
    setModalMode(null);
    setToast(
      `Added ${cleaned} to local demo storage. Real GitHub App connection will be available after backend integration.`
    );
  };

  return (
    <AppShell title="Repositories">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-lg text-dark-text dark:text-cream">
            Connected GitHub Repositories
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-muted-beige">
            Demo repository registry. Real GitHub OAuth &amp; webhook syncing require ASP.NET Core
            backend integration.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalMode({ type: 'connect' })}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-deep-forest dark:bg-soft-sage text-cream dark:text-dark-green font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity duration-state-change shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Connect Repository</span>
        </button>
      </section>

      {/* Search & Filter Bar */}
      <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-muted-beige pointer-events-none"
          >
            <Search className="w-4 h-4" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter connected repositories..."
            className="w-full pl-9 pr-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream placeholder:text-light-on-surface-variant dark:placeholder:text-muted-beige font-body text-body-md focus:outline-none focus:ring-2 focus:ring-soft-sage"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by visibility"
            value={visibilityFilter}
            onChange={(e) => setVisibilityFilter(e.target.value)}
            className="px-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
          >
            <option>All visibility</option>
            <option>Private</option>
            <option>Public</option>
          </select>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
          >
            <option>All statuses</option>
            <option>Connected</option>
            <option>Paused</option>
          </select>
        </div>
      </section>

      {/* Warm Cream Repository Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {filteredRepositories.length === 0 ? (
          <div className="md:col-span-2 bg-cream text-dark-text border border-sand rounded-lg p-8 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No repositories match your current filter.
            </p>
          </div>
        ) : (
          filteredRepositories.map((repo) => {
            const VisibilityIcon = repo.visibility === 'Public' ? Globe : Lock;
            return (
              <article
                key={repo.id}
                className="h-full bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <VisibilityIcon
                          className="w-4 h-4 text-light-on-surface-variant shrink-0"
                          aria-hidden="true"
                        />
                        <h3 className="font-mono text-mono-md font-medium text-dark-text truncate">
                          {repo.slug}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 font-body text-body-sm text-light-on-surface-variant mt-1">
                        <span>Owner: {repo.owner}</span>
                        <span>•</span>
                        <span>{repo.visibility}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-dark-text">
                          <GitBranch className="w-3 h-3" aria-hidden="true" />
                          {repo.defaultBranch}
                        </span>
                      </div>
                    </div>
                    <StatusBadge label={repo.status} />
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Last activity: {repo.recentActivity}
                  </p>
                </div>

                <footer className="pt-3 border-t border-sand flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={repo.autoReviewEnabled}
                      onChange={() => handleToggleAutoReview(repo.id)}
                      className="sr-only peer"
                    />
                    <div
                      className={`w-9 h-5 rounded-full relative transition-colors duration-state-change ${
                        repo.autoReviewEnabled ? 'bg-sage-green' : 'bg-muted-beige'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-cream transition-all duration-state-change ${
                          repo.autoReviewEnabled ? 'right-0.5' : 'left-0.5'
                        }`}
                      />
                    </div>
                    <span
                      className={`font-label text-label-sm ${
                        repo.autoReviewEnabled ? 'text-dark-text' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {repo.autoReviewEnabled ? 'Auto-review enabled' : 'Auto-review disabled'}
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/reviews?repo=${encodeURIComponent(repo.slug)}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-muted-beige bg-warm-beige font-label text-label-sm text-dark-text hover:bg-sand transition-colors duration-state-change"
                    >
                      <span>Reviews</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setModalMode({ type: 'configure', repo })}
                      className="px-3 py-1.5 rounded bg-deep-forest text-cream font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change"
                    >
                      Configure
                    </button>
                  </div>
                </footer>
              </article>
            );
          })
        )}
      </section>

      {/* Connect / Configure Modal */}
      {modalMode ? (
        <div
          className="fixed inset-0 z-50 bg-dark-green/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-cream text-dark-text border border-sand rounded-lg p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-headline text-headline-md text-dark-text">
                {modalMode.type === 'connect'
                  ? 'Connect GitHub Repository (Demo)'
                  : `Configure ${modalMode.repo.slug}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close modal"
                className="text-light-on-surface-variant hover:text-dark-text"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {modalMode.type === 'connect' ? (
              <form onSubmit={handleAddPreviewRepo} className="flex flex-col gap-4">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Add a repository to your local browser demo list. Real GitHub App installation and
                  webhook registration require your ASP.NET Core backend.
                </p>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-dark-text">Repository slug</span>
                  <input
                    type="text"
                    value={newRepoSlug}
                    onChange={(e) => setNewRepoSlug(e.target.value)}
                    placeholder="acme-corp/payments-worker"
                    className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text font-mono text-mono-sm focus:outline-none focus:ring-2 focus:ring-sage-green"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-dark-text">Default branch</span>
                    <input
                      type="text"
                      value={newRepoBranch}
                      onChange={(e) => setNewRepoBranch(e.target.value)}
                      className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text font-mono text-mono-sm focus:outline-none focus:ring-2 focus:ring-sage-green"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-dark-text">Visibility</span>
                    <select
                      value={newRepoVisibility}
                      onChange={(e) => setNewRepoVisibility(e.target.value)}
                      className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-sage-green"
                    >
                      <option>Private</option>
                      <option>Public</option>
                    </select>
                  </label>
                </div>
                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="px-3.5 py-2 rounded border border-muted-beige bg-warm-beige font-label text-label-sm text-dark-text hover:bg-sand"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-deep-forest text-cream font-label text-label-sm hover:opacity-90"
                  >
                    Add Demo Repo
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="p-3.5 rounded bg-warm-beige border border-sand flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Default Branch
                    </span>
                    <code className="font-mono text-mono-sm text-dark-text">
                      {modalMode.repo.defaultBranch}
                    </code>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      SonarQube Project Key
                    </span>
                    <code className="font-mono text-mono-sm text-dark-text">
                      {modalMode.repo.sonarProjectKey}
                    </code>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Auto-Review
                    </span>
                    <span className="font-label text-label-sm text-dark-text">
                      {modalMode.repo.autoReviewEnabled ? 'Enabled' : 'Paused'}
                    </span>
                  </div>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Webhook secret &amp; branch protection rules will sync via your ASP.NET Core
                  backend once connected.
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="px-4 py-2 rounded bg-deep-forest text-cream font-label text-label-sm hover:opacity-90"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </AppShell>
  );
}
