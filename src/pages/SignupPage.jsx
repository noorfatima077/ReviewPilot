import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { AuthLayout } from '../components/auth/AuthLayout';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errors = {};
    if (!fullName.trim()) {
      errors.fullName = 'Full name is required.';
    } else if (fullName.trim().length < 2) {
      errors.fullName = 'Enter at least 2 characters.';
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = 'Work email is required.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Confirm your password.';
    } else if (confirmPassword !== password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (!acceptTerms) {
      errors.acceptTerms = 'You must agree to the demo terms and conditions.';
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
      await signup({ fullName, email, password });
      setSuccessMsg('Demo account created and signed in! Redirecting to dashboard...');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setFormError(err.message || 'Could not create demo account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <section className="bg-cream text-dark-text border border-sand dark:border-white/20 rounded-lg p-7 sm:p-8 shadow-2xl flex flex-col gap-5">
        <div className="flex flex-col gap-2 text-center">
          <div className="w-12 h-12 rounded-md bg-deep-forest text-cream flex items-center justify-center mx-auto mb-1 shadow-sm">
            <BrandLogo className="w-6 h-6" />
          </div>
          <h1 className="font-headline text-headline-lg text-dark-text text-balance">
            Create your ReviewPilot account
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Register a local demo account in browser storage to explore the full ReviewPilot
            workspace.
          </p>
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
            <label htmlFor="signup-name" className="font-label text-label-sm text-dark-text">
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (fieldErrors.fullName) setFieldErrors((prev) => ({ ...prev, fullName: '' }));
              }}
              placeholder="Alex Rivera"
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
            {fieldErrors.fullName ? (
              <p className="font-body text-body-sm text-light-error">{fieldErrors.fullName}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-email" className="font-label text-label-sm text-dark-text">
              Work email
            </label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
              }}
              placeholder="alex@acme.dev"
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
            {fieldErrors.email ? (
              <p className="font-body text-body-sm text-light-error">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-password" className="font-label text-label-sm text-dark-text">
              Password (minimum 8 characters)
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }));
                }}
                placeholder="Create a strong password"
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

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="signup-confirm-password"
              className="font-label text-label-sm text-dark-text"
            >
              Confirm password
            </label>
            <input
              id="signup-confirm-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) {
                  setFieldErrors((prev) => ({ ...prev, confirmPassword: '' }));
                }
              }}
              placeholder="Re-enter your password"
              className="w-full px-3 py-2 rounded bg-warm-beige border border-muted-beige text-dark-text placeholder:text-light-on-surface-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-sage-green"
            />
            {fieldErrors.confirmPassword ? (
              <p className="font-body text-body-sm text-light-error">
                {fieldErrors.confirmPassword}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <label className="inline-flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => {
                  setAcceptTerms(e.target.checked);
                  if (fieldErrors.acceptTerms) {
                    setFieldErrors((prev) => ({ ...prev, acceptTerms: '' }));
                  }
                }}
                className="mt-0.5 rounded-sm border-muted-beige text-sage-green focus:ring-sage-green"
              />
              <span className="font-body text-body-sm text-dark-text">
                I agree to the ReviewPilot Terms &amp; Conditions and understand this is a local
                frontend demo.
              </span>
            </label>
            {fieldErrors.acceptTerms ? (
              <p className="font-body text-body-sm text-light-error">{fieldErrors.acceptTerms}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-deep-forest text-cream font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        <p className="font-body text-body-sm text-center text-light-on-surface-variant">
          Already have a ReviewPilot account?{' '}
          <Link to="/login" className="font-medium text-dark-text underline underline-offset-2">
            Sign in
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}
