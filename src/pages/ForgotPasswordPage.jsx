import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, KeyRound, Loader2 } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmittedEmail('');

    const trimmed = email.trim();
    if (!trimmed) {
      setError('Email address is required.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setLoading(false);
    setSubmittedEmail(trimmed);
  };

  return (
    <AuthLayout>
      <section className="bg-cream text-dark-text border border-sand dark:border-white/20 rounded-lg p-7 sm:p-8 shadow-2xl flex flex-col gap-5">
        <div className="flex flex-col gap-2 text-center">
          <div className="w-12 h-12 rounded-md bg-deep-forest text-cream flex items-center justify-center mx-auto mb-1 shadow-sm">
            <KeyRound className="w-5 h-5 text-soft-sage" aria-hidden="true" />
          </div>
          <h1 className="font-headline text-headline-lg text-dark-text">Reset your password</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Enter your work email to check the password reset flow.
          </p>
        </div>

        {submittedEmail ? (
          <div
            role="status"
            className="rounded bg-light-info-container text-light-on-info-container px-4 py-3 flex items-start gap-2.5 font-body text-body-sm"
          >
            <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Demo notice: Password reset emails for{' '}
              <strong className="font-medium">{submittedEmail}</strong> require ASP.NET Core
              backend and SMTP/email integration. No real email was sent.
            </span>
          </div>
        ) : null}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="forgot-email" className="font-label text-label-sm text-dark-text">
              Work email
            </label>
            <input
              id="forgot-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="alex@reviewpilot.dev"
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
            {error ? <p className="font-body text-body-sm text-light-error">{error}</p> : null}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-deep-forest text-cream font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Checking...</span>
              </>
            ) : (
              <span>Send Reset Instructions</span>
            )}
          </button>
        </form>

        <Link
          to="/login"
          className="inline-flex items-center justify-center gap-1.5 font-label text-label-sm text-deep-forest hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Sign In</span>
        </Link>
      </section>
    </AuthLayout>
  );
}
