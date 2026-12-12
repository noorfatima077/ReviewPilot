import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2, Sparkles } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { AuthLayout } from '../components/auth/AuthLayout';
import { ToastBanner } from '../components/common/ToastBanner';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const navigate = useNavigate();
  const { login, rememberedEmail } = useAuth();

  const [email, setEmail] = useState(rememberedEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail));
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const validate = () => {
    const errors = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = 'Work email is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await login({ email, password, rememberMe });
      setSuccessMsg('Signed in to ReviewPilot demo workspace. Redirecting...');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setFormError(err.message || 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('demo@reviewpilot.dev');
    setPassword('ReviewPilot2026!');
    setRememberMe(true);
    setFieldErrors({});
    setFormError('');
  };

  return (
    <AuthLayout>
      <section className="bg-cream text-dark-text border border-sand dark:border-white/20 rounded-lg p-7 sm:p-8 shadow-2xl flex flex-col gap-5">
        <div className="flex flex-col gap-2 text-center">
          <div className="w-12 h-12 rounded-md bg-deep-forest text-cream flex items-center justify-center mx-auto mb-1 shadow-sm">
            <BrandLogo className="w-6 h-6" />
          </div>
          <h1 className="font-headline text-headline-lg text-dark-text text-balance">
            Welcome to ReviewPilot
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Sign in to your AI + SonarQube pull request review workspace.
          </p>
        </div>

        {/* Demo Authentication Helper Box */}
        <div className="rounded bg-warm-beige border border-muted-beige p-3.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-deep-forest">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Frontend Demo Auth (localStorage)
            </span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-2.5 py-1 rounded-sm bg-deep-forest text-cream font-label text-label-sm hover:opacity-90 transition-opacity"
            >
              Fill Demo Account
            </button>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Use <code className="font-mono text-mono-sm text-dark-text">demo@reviewpilot.dev</code>{' '}
            / <code className="font-mono text-mono-sm text-dark-text">ReviewPilot2026!</code> or{' '}
            <Link to="/signup" className="underline font-medium text-dark-text">
              register a new demo account
            </Link>
            .
          </p>
        </div>

        {/* OAuth Providers */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() =>
              setToast('GitHub authentication will be available after backend integration.')
            }
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded bg-warm-beige border border-muted-beige text-dark-text font-label text-label-lg hover:bg-sand transition-colors duration-state-change"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
              />
            </svg>
            <span>Continue with GitHub</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setToast('Google authentication will be available after backend integration.')
            }
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded bg-warm-beige border border-muted-beige text-dark-text font-label text-label-lg hover:bg-sand transition-colors duration-state-change"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-muted-beige" />
          <span className="flex-shrink mx-3 font-label text-label-sm text-light-on-surface-variant">
            or sign in with email
          </span>
          <div className="flex-grow border-t border-muted-beige" />
        </div>

        {formError ? (
          <div
            role="alert"
            className="rounded bg-light-error-container text-light-on-error-container px-3.5 py-2.5 flex items-start gap-2 font-body text-body-sm"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        ) : null}

        {successMsg ? (
          <div
            role="status"
            className="rounded bg-light-success-container text-light-on-success-container px-3.5 py-2.5 flex items-start gap-2 font-body text-body-sm"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{successMsg}</span>
          </div>
        ) : null}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-email" className="font-label text-label-sm text-dark-text">
              Work email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="alex@reviewpilot.dev"
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
            {fieldErrors.email ? (
              <p className="font-body text-body-sm text-light-error">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="font-label text-label-sm text-dark-text">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="font-label text-label-sm text-deep-forest hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }));
                }}
                placeholder="Enter your password"
                className="w-full pl-3 pr-10 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-dark-text p-1"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {fieldErrors.password ? (
              <p className="font-body text-body-sm text-light-error">{fieldErrors.password}</p>
            ) : null}
          </div>

          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded-sm border-muted-beige text-sage-green focus:ring-sage-green"
            />
            <span className="font-body text-body-sm text-dark-text">Remember me on this browser</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-deep-forest text-cream font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In to ReviewPilot</span>
            )}
          </button>
        </form>

        <p className="font-body text-body-sm text-center text-light-on-surface-variant">
          New to ReviewPilot?{' '}
          <Link to="/signup" className="font-medium text-dark-text underline underline-offset-2">
            Create Account
          </Link>
        </p>
      </section>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </AuthLayout>
  );
}
