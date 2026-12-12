import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { ThemeToggle } from '../components/common/ThemeToggle';
import { useAuth } from '../context/AuthContext';

export function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased relative overflow-x-hidden min-h-screen flex flex-col justify-between p-6 md:p-8">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-sage-green/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full bg-soft-sage/15 blur-3xl" />
      </div>

      <header className="relative w-full max-w-5xl mx-auto flex items-center justify-between">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-deep-forest/80 border border-white/15 backdrop-blur-md flex items-center justify-center text-cream shadow-sm">
            <BrandLogo className="w-5 h-5" />
          </div>
          <span className="font-title text-title-md text-light-on-surface dark:text-cream">
            ReviewPilot
          </span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative w-full max-w-lg mx-auto my-12">
        <section className="bg-cream text-dark-text border border-sand rounded-lg p-8 shadow-2xl flex flex-col items-center text-center gap-5">
          <div className="w-14 h-14 rounded-md bg-deep-forest text-cream flex items-center justify-center shadow-sm">
            <Compass className="w-7 h-7 text-soft-sage" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-sage-green">
              Error 404
            </span>
            <h1 className="font-headline text-headline-lg text-dark-text">Page not found</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              The route you requested does not exist in ReviewPilot. Return to your workspace or
              sign in to continue.
            </p>
          </div>
          <Link
            to={isAuthenticated ? '/dashboard' : '/login'}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-deep-forest text-cream font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isAuthenticated ? 'Back to Dashboard' : 'Go to Login'}</span>
          </Link>
        </section>
      </main>

      <footer className="relative w-full max-w-5xl mx-auto text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-muted-beige">
          ReviewPilot • Automated Pull Request Intelligence
        </p>
      </footer>
    </div>
  );
}
