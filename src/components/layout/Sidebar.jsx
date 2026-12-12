import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  FolderGit2,
  GitPullRequest,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../assets/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { reviewPilotService } from '../../services/reviewPilotService';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, matchPaths: ['/dashboard'] },
  { label: 'Repositories', to: '/repositories', icon: FolderGit2, matchPaths: ['/repositories'] },
  { label: 'Reviews', to: '/reviews', icon: GitPullRequest, matchPaths: ['/reviews'] },
  { label: 'Review History', to: '/history', icon: History, matchPaths: ['/history'] },
  { label: 'Evaluation', to: '/evaluation', icon: BarChart3, matchPaths: ['/evaluation'] },
  { label: 'Settings', to: '/settings', icon: Settings, matchPaths: ['/settings'] },
];

export function Sidebar({ currentPath, mobileOpen, onCloseMobile }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const workspace = reviewPilotService.getWorkspaceSummary();

  const isRouteActive = (item) => {
    if (item.to === '/reviews' && currentPath.startsWith('/reviews')) return true;
    return item.matchPaths.includes(currentPath);
  };

  const handleLogout = () => {
    logout();
    onCloseMobile();
    navigate('/login', { replace: true });
  };

  return (
    <>
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-dark-green/60 backdrop-blur-sm lg:hidden"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      ) : null}

      <aside
        id="app-sidebar"
        className={`${
          mobileOpen ? 'fixed inset-y-0 left-0 z-50 flex flex-col w-64' : 'hidden'
        } lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:min-h-screen bg-light-sidebar/95 dark:bg-dark-sidebar/80 backdrop-blur-md text-cream border-r border-white/15`}
      >
        <div className="h-16 px-5 flex items-center justify-between gap-3 border-b border-white/10">
          <Link to="/dashboard" onClick={onCloseMobile} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-soft-sage/20 border border-white/15 flex items-center justify-center text-cream">
              <BrandLogo className="w-4 h-4" />
            </div>
            <span className="font-title text-title-md text-cream">ReviewPilot</span>
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-cream/80 hover:bg-white/10 hover:text-cream"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex-1 px-3 py-5 flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item);
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'flex items-center gap-3 px-3.5 py-2.5 rounded bg-warm-beige text-dark-text font-label text-label-lg shadow-sm'
                    : 'flex items-center gap-3 px-3.5 py-2.5 rounded text-cream/80 hover:bg-white/10 hover:text-cream font-label text-label-lg transition-colors duration-state-change'
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 flex flex-col gap-2.5">
          <div className="flex items-center gap-3 px-3 py-2 rounded bg-white/5 border border-white/10">
            <div className="w-7 h-7 rounded-sm bg-soft-sage/25 flex items-center justify-center font-label text-label-sm text-cream">
              {workspace.orgInitials}
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-cream truncate">
                {user?.workspace || workspace.orgName}
              </p>
              <p className="font-body text-body-sm text-cream/70 truncate">
                {workspace.reposConnectedCount} demo repos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded text-cream/80 hover:bg-white/10 hover:text-cream font-label text-label-sm transition-colors duration-state-change"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
