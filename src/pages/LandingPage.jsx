import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AudioLines, Brain, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { RobotMascot } from '../components/landing/RobotMascot';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

const FEATURES = [
  {
    icon: Brain,
    title: 'AI-Powered Reviews',
    text: 'Advanced AI models analyze your code and detect potential issues.',
  },
  {
    icon: ShieldCheck,
    title: 'Smart Issue Detection',
    text: 'Find bugs, vulnerabilities and code smells before they reach production.',
  },
  {
    icon: AudioLines,
    title: 'Quality Insights',
    text: 'Actionable insights to help you improve code quality and team productivity.',
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-green text-cream font-body antialiased">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 md:px-10">
        {/* Header */}
        <header className="flex items-center justify-between py-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BrandLogo className="h-6 w-6 text-soft-sage" />
            <span className="font-title text-lg font-semibold tracking-tight">ReviewPilot</span>
          </Link>

          <nav className="hidden items-center gap-8 font-label text-label-lg text-warm-beige md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors hover:text-cream">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              to="/login"
              className="font-label text-label-lg text-warm-beige transition-colors hover:text-cream"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="rounded-md bg-sage-green px-4 py-2 font-label text-label-lg text-cream transition-colors hover:bg-muted-sage"
            >
              Get started
            </Link>
          </div>
        </header>

        <main className="flex flex-1 flex-col justify-center py-10 md:py-14">
          {/* Hero */}
          <section className="grid items-center gap-12 md:grid-cols-2">
            <div className="flex max-w-xl flex-col items-start gap-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-label text-label-sm uppercase tracking-wider text-soft-sage">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Powered Code Reviewer
              </span>

              <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Ship better code.
                <br />
                <span className="text-soft-sage">With confidence.</span>
              </h1>

              <p className="max-w-md text-base leading-relaxed text-muted-beige md:text-lg">
                ReviewPilot helps developers identify issues, improve code quality, and ship
                secure, clean and reliable software.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-md bg-soft-sage px-6 py-3 font-label text-label-lg text-dark-green transition-colors hover:bg-warm-beige"
                >
                  Get started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  className="rounded-md border border-white/20 px-6 py-3 font-label text-label-lg text-cream transition-colors hover:bg-white/10"
                >
                  Sign in
                </Link>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <RobotMascot className="w-48 sm:w-56 md:w-64 lg:w-72" />
            </div>
          </section>

          {/* Features */}
          <section
            id="features"
            className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:mt-20 md:grid-cols-3 md:gap-0"
          >
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`flex items-start gap-4 md:px-8 ${
                    i === 0 ? 'md:pl-0' : 'md:border-l md:border-white/10'
                  }`}
                >
                  <Icon className="mt-0.5 h-7 w-7 shrink-0 text-soft-sage" aria-hidden="true" />
                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-title text-title-md text-cream">{f.title}</h2>
                    <p className="font-body text-body-sm text-muted-beige">{f.text}</p>
                  </div>
                </div>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}

export default LandingPage;