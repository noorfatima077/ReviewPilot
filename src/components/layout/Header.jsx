import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, LogOut, Menu, Search, Settings } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import {
  ACTIVE_PR_REVIEWS,
  ARCHIVED_REVIEW_HISTORY,
  SAMPLE_NOTIFICATIONS,
} from '../../data/mockData';
import { reviewPilotService } from '../../services/reviewPilotService';

export function Header({ title, breadcrumb, onOpenMobileMenu }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { prs: [], repos: [] };

    const allPrs = [...ACTIVE_PR_REVIEWS, ...ARCHIVED_REVIEW_HISTORY];
    const prs = allPrs
      .filter(
        (pr) =>
          pr.title.toLowerCase().includes(q) ||
          pr.number.toLowerCase().includes(q) ||
          pr.repository.toLowerCase().includes(q) ||
          (pr.commitHash && pr.commitHash.toLowerCase().includes(q))
      )
      .slice(0, 4);

    const repos = reviewPilotService
      .getRepositories()
      .filter((r) => r.slug.toLowerCase().includes(q))
      .slice(0, 3);

    return { prs, repos };
  }, [searchQuery]);

  const hasResults = quickResults.prs.length > 0 || quickResults.repos.length > 0;

  const handleLogout = () => {
    setProfileMenuOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="relative z-30 h-16 px-4 sm:px-6 bg-cream/75 dark:bg-dark-sidebar/65 backdrop-blur-md border-b border-muted-beige/60 dark:border-white/15 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          id="mobile-menu-btn"
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-muted-beige dark:border-white/15 text-dark-text dark:text-cream shrink-0"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>

        {breadcrumb ? (
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={breadcrumb.to}
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant dark:text-muted-beige hover:text-dark-text dark:hover:text-cream shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{breadcrumb.parentLabel}</span>
            </Link>
            <span className="text-muted-beige dark:text-white/25">/</span>
            <h1 className="font-headline text-headline-md text-dark-text dark:text-cream tabular-nums truncate">
              {breadcrumb.currentLabel}
            </h1>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 min-w-0">
            <h1 className="font-headline text-headline-md text-dark-text dark:text-cream truncate">
              {title}
            </h1>
            <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded bg-warm-beige dark:bg-deep-forest/80 border border-muted-beige/70 dark:border-white/15 font-label text-label-sm text-light-on-surface-variant dark:text-soft-sage shrink-0">
              Demo Mode
            </span>
          </div>
        )}
      </div>

      {/* Global Search Input */}
      <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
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
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
          placeholder="Search PRs, repositories, or commits..."
          className="w-full pl-9 pr-3 py-1.5 rounded bg-warm-beige/80 dark:bg-deep-forest/65 border border-muted-beige/70 dark:border-white/15 text-dark-text dark:text-cream placeholder:text-light-on-surface-variant dark:placeholder:text-muted-beige font-body text-body-sm focus:outline-none focus:ring-2 focus:ring-soft-sage"
        />

        {searchFocused && searchQuery.trim().length > 0 ? (
          <div className="absolute left-0 right-0 top-full mt-2 bg-cream text-dark-text border border-sand rounded-md shadow-2xl overflow-hidden z-40">
            {!hasResults ? (
              <p className="px-4 py-3 font-body text-body-sm text-light-on-surface-variant">
                No matching PRs or repositories found.
              </p>
            ) : (
              <div className="divide-y divide-sand">
                {quickResults.prs.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onMouseDown={() => {
                      navigate(`/reviews/${pr.id}`);
                      setSearchQuery('');
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-warm-beige flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-body-sm font-medium text-dark-text truncate">
                        <span className="font-mono text-mono-sm text-light-on-surface-variant mr-1.5">
                          {pr.number}
                        </span>
                        {pr.title}
                      </p>
                      <p className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                        {pr.repository}
                      </p>
                    </div>
                    <span className="font-label text-label-sm text-deep-forest shrink-0">
                      Review
                    </span>
                  </button>
                ))}
                {quickResults.repos.map((repo) => (
                  <button
                    key={repo.id}
                    type="button"
                    onMouseDown={() => {
                      navigate('/repositories');
                      setSearchQuery('');
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-warm-beige flex items-center justify-between gap-3"
                  >
                    <span className="font-mono text-mono-sm text-dark-text truncate">
                      {repo.slug}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                      Repo
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5 shrink-0">
        <ThemeToggle />

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen((prev) => !prev);
              setProfileMenuOpen(false);
            }}
            aria-label="View notifications"
            aria-expanded={notificationsOpen}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-warm-beige/80 dark:bg-deep-forest/70 border border-muted-beige/60 dark:border-white/15 text-dark-text dark:text-cream hover:opacity-90 transition-opacity duration-state-change"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            <span
              className="absolute top-2 right-2 w-2 h-2 rounded-full bg-light-error dark:bg-dark-error"
              aria-hidden="true"
            />
          </button>

          {notificationsOpen ? (
            <div className="absolute right-0 mt-2 w-80 bg-cream text-dark-text border border-sand rounded-md shadow-2xl overflow-hidden z-40">
              <div className="px-4 py-3 bg-warm-beige border-b border-sand flex items-center justify-between">
                <span className="font-label text-label-sm text-dark-text">
                  Sample Alerts (Demo)
                </span>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(false)}
                  className="font-label text-label-sm text-deep-forest hover:underline"
                >
                  Close
                </button>
              </div>
              <div className="divide-y divide-sand">
                {SAMPLE_NOTIFICATIONS.map((item) => (
                  <Link
                    key={item.id}
                    to={item.route}
                    onClick={() => setNotificationsOpen(false)}
                    className="block px-4 py-3 hover:bg-warm-beige/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-label text-label-sm text-dark-text">{item.title}</p>
                      <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {item.detail}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileMenuOpen((prev) => !prev);
              setNotificationsOpen(false);
            }}
            aria-label="Open profile menu"
            aria-expanded={profileMenuOpen}
            className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded bg-warm-beige/80 dark:bg-deep-forest/70 border border-muted-beige/60 dark:border-white/15 hover:opacity-95 transition-opacity"
          >
            <div className="w-7 h-7 rounded-sm bg-deep-forest dark:bg-soft-sage text-cream dark:text-dark-green flex items-center justify-center font-label text-label-sm">
              {user?.initials || 'RP'}
            </div>
            <span className="hidden sm:inline font-label text-label-sm text-dark-text dark:text-cream">
              {user?.fullName || 'Demo User'}
            </span>
          </button>

          {profileMenuOpen ? (
            <div className="absolute right-0 mt-2 w-60 bg-cream text-dark-text border border-sand rounded-md shadow-2xl overflow-hidden z-40">
              <div className="px-4 py-3 bg-warm-beige border-b border-sand">
                <p className="font-label text-label-sm text-dark-text">
                  {user?.fullName || 'Demo User'}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {user?.email || 'demo@reviewpilot.dev'}
                </p>
              </div>
              <div className="p-1.5 flex flex-col gap-0.5">
                <Link
                  to="/settings"
                  onClick={() => setProfileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-sm font-label text-label-sm text-dark-text hover:bg-warm-beige"
                >
                  <Settings className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
                  <span>Workspace Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-sm font-label text-label-sm text-light-error hover:bg-light-error-container/60"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
