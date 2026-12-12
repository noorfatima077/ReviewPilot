import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Mail, Moon, Sun, X } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { ToastBanner } from '../components/common/ToastBanner';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { WORKSPACE_INFO } from '../data/mockData';
import { reviewPilotService } from '../services/reviewPilotService';

export function SettingsPage() {
  const navigate = useNavigate();
  const { user, updateProfile, logout } = useAuth();
  const { isDark, setTheme } = useTheme();

  const [fullName, setFullName] = useState(user?.fullName || WORKSPACE_INFO.user.name);
  const [workEmail, setWorkEmail] = useState(user?.email || WORKSPACE_INFO.user.email);
  const [notifPrefs, setNotifPrefs] = useState(() =>
    reviewPilotService.getNotificationSettings()
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [toast, setToast] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !workEmail.trim()) {
      setToast('Full name and work email cannot be empty.');
      return;
    }
    updateProfile({ fullName, email: workEmail });
    setToast('Demo profile updated in browser localStorage.');
  };

  const handleSaveNotifications = () => {
    reviewPilotService.saveNotificationSettings(notifPrefs);
    setToast(
      'Notification preferences saved in localStorage. Email/Slack delivery requires ASP.NET Core backend integration.'
    );
  };

  const handleSignOut = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <AppShell title="Settings" maxWidthClass="max-w-4xl">
      {/* User Profile (Warm Cream Panel) */}
      <form
        onSubmit={handleSaveProfile}
        className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-md bg-deep-forest text-cream flex items-center justify-center font-headline text-headline-md shrink-0">
              {user?.initials || 'RP'}
            </div>
            <div>
              <h2 className="font-title text-title-md text-dark-text">User Profile</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Manage your demo identity and workspace display name.
              </p>
            </div>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-deep-forest text-cream font-label text-label-sm hover:opacity-90 transition-opacity"
          >
            Save Profile
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-dark-text">Full name</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-dark-text">Work email</span>
            <input
              type="email"
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
          </label>
        </div>
      </form>

      {/* Connected Accounts */}
      <section className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col gap-4">
        <div>
          <h2 className="font-title text-title-md text-dark-text">Connected Accounts</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            GitHub App authorization and Google SSO status (requires backend integration).
          </p>
        </div>

        <div className="divide-y divide-sand">
          <div className="py-3.5 first:pt-0 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-warm-beige flex items-center justify-center text-dark-text">
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-label text-label-lg text-dark-text">GitHub Account</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Not connected to live OAuth • Demo handle{' '}
                  <span className="font-mono text-mono-sm text-dark-text">
                    {WORKSPACE_INFO.user.githubHandle}
                  </span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setToast('GitHub authentication will be available after backend integration.')
              }
              className="px-3 py-1.5 rounded border border-muted-beige bg-warm-beige font-label text-label-sm text-dark-text hover:bg-sand transition-colors"
            >
              Connect GitHub
            </button>
          </div>

          <div className="py-3.5 last:pb-0 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-warm-beige flex items-center justify-center text-dark-text">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-label text-label-lg text-dark-text">Google Account</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Not connected to live OAuth • Demo email{' '}
                  <span className="font-mono text-mono-sm text-dark-text">
                    {WORKSPACE_INFO.user.googleEmail}
                  </span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setToast('Google authentication will be available after backend integration.')
              }
              className="px-3 py-1.5 rounded border border-muted-beige bg-warm-beige font-label text-label-sm text-dark-text hover:bg-sand transition-colors"
            >
              Manage
            </button>
          </div>
        </div>
      </section>

      {/* Appearance / Theme Preferences */}
      <section className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col gap-4">
        <div>
          <h2 className="font-title text-title-md text-dark-text">Appearance</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Switch between Dark Forest Green (Primary) and Warm Beige Light Mode.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setTheme('dark')}
            aria-pressed={isDark}
            className="p-4 rounded border border-deep-forest bg-deep-forest text-cream text-left flex items-center justify-between gap-3 hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center gap-3">
              <Moon className="w-4 h-4 text-soft-sage" aria-hidden="true" />
              <div>
                <p className="font-label text-label-lg text-cream">Dark Mode</p>
                <p className="font-body text-body-sm text-muted-beige">
                  Deep forest glassmorphism
                </p>
              </div>
            </div>
            <span
              className={`w-3 h-3 rounded-full border border-soft-sage ${
                isDark ? 'bg-soft-sage' : 'bg-transparent'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setTheme('light')}
            aria-pressed={!isDark}
            className="p-4 rounded border border-muted-beige bg-warm-beige text-dark-text text-left flex items-center justify-between gap-3 hover:bg-sand transition-colors"
          >
            <div className="flex items-center gap-3">
              <Sun className="w-4 h-4 text-sage-green" aria-hidden="true" />
              <div>
                <p className="font-label text-label-lg text-dark-text">Light Mode</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Warm beige &amp; cream canvas
                </p>
              </div>
            </div>
            <span
              className={`w-3 h-3 rounded-full border border-sage-green ${
                !isDark ? 'bg-sage-green' : 'bg-transparent'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Notification Preferences */}
      <section className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-col gap-4">
        <div>
          <h2 className="font-title text-title-md text-dark-text">Notification Preferences</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            Control when ReviewPilot sends review alerts and email digests (saved locally in demo
            mode).
          </p>
        </div>

        <div className="divide-y divide-sand">
          <label className="py-3 first:pt-0 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="font-label text-label-lg text-dark-text">Review completed alerts</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Notify when AI and SonarQube complete a pull request review.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifPrefs.reviewCompletedAlerts}
              onChange={(e) =>
                setNotifPrefs((prev) => ({ ...prev, reviewCompletedAlerts: e.target.checked }))
              }
              className="rounded-sm border-muted-beige text-sage-green focus:ring-sage-green"
            />
          </label>

          <label className="py-3 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="font-label text-label-lg text-dark-text">
                Critical security &amp; bug alerts
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Immediate notification when a Critical issue blocks a PR.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifPrefs.criticalAlerts}
              onChange={(e) =>
                setNotifPrefs((prev) => ({ ...prev, criticalAlerts: e.target.checked }))
              }
              className="rounded-sm border-muted-beige text-sage-green focus:ring-sage-green"
            />
          </label>

          <label className="py-3 last:pb-0 flex items-center justify-between gap-4 cursor-pointer">
            <div>
              <p className="font-label text-label-lg text-dark-text">Weekly email preferences</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Digest of caught bugs, accuracy, and team review velocity.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifPrefs.weeklyEmailDigest}
              onChange={(e) =>
                setNotifPrefs((prev) => ({ ...prev, weeklyEmailDigest: e.target.checked }))
              }
              className="rounded-sm border-muted-beige text-sage-green focus:ring-sage-green"
            />
          </label>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={handleSaveNotifications}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-deep-forest text-cream font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Save Preferences
          </button>
        </div>
      </section>

      {/* Account Settings */}
      <section className="bg-cream text-dark-text border border-sand dark:border-white/15 rounded-lg p-6 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-title-md text-dark-text">Account</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Sign out of your demo session or inspect account removal options.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded border border-muted-beige bg-warm-beige text-dark-text font-label text-label-lg hover:bg-sand transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
          <button
            type="button"
            onClick={() => setDeleteDialogOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded bg-light-error-container text-light-on-error-container font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Delete Account
          </button>
        </div>
      </section>

      {deleteDialogOpen ? (
        <div
          className="fixed inset-0 z-50 bg-dark-green/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-cream text-dark-text border border-sand rounded-lg p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-md text-dark-text">
                Account Deletion (Demo)
              </h3>
              <button
                type="button"
                onClick={() => setDeleteDialogOpen(false)}
                aria-label="Close modal"
                className="text-light-on-surface-variant hover:text-dark-text"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Permanent account deletion and GitHub App token revocation require your ASP.NET Core
              backend endpoint. Use Sign Out to end the current local demo session.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setDeleteDialogOpen(false)}
                className="px-4 py-2 rounded bg-deep-forest text-cream font-label text-label-sm hover:opacity-90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </AppShell>
  );
}
