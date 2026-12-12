import React from 'react';
import { Link } from 'react-router-dom';
import { EyeOff, GitBranch, Lock } from 'lucide-react';
import { BrandLogo } from '../../assets/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';

export function AuthLayout({ children }) {
  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased relative overflow-x-hidden min-h-screen">
      {/* Ambient Soft Green Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-sage-green/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full bg-soft-sage/15 blur-3xl" />
      </div>

      <div className="relative min-h-screen flex flex-col justify-between p-6 md:p-8">
        <header className="w-full max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/login" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-sm bg-deep-forest/80 border border-white/15 backdrop-blur-md flex items-center justify-center text-cream shadow-sm">
              <BrandLogo className="w-5 h-5" />
            </div>
            <span className="font-title text-title-md text-light-on-surface dark:text-cream tracking-tight">
              ReviewPilot
            </span>
          </Link>
          <ThemeToggle />
        </header>

        <main className="w-full max-w-md mx-auto flex flex-col gap-6 my-8">
          {children}

          {/* Trust signal row in glass pill */}
          <div className="flex flex-wrap items-center justify-center gap-6 px-5 py-3 rounded-md bg-cream/70 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige/60 dark:border-white/15 text-dark-text dark:text-cream">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-label-sm">SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-1.5">
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-label-sm">Zero code retention</span>
            </div>
            <div className="flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-label text-label-sm">GitHub App verified</span>
            </div>
          </div>
        </main>

        <footer className="w-full max-w-5xl mx-auto text-center">
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-muted-beige">
            ReviewPilot • Automated Pull Request Intelligence
          </p>
        </footer>
      </div>
    </div>
  );
}
