import React from 'react';

const STATUS_STYLES = {
  Completed: {
    container: 'bg-light-success-container text-light-on-success-container',
    dot: 'bg-light-success',
  },
  'Issues Found': {
    container: 'bg-light-warning-container text-light-on-warning-container',
    dot: 'bg-light-warning',
  },
  'In Progress': {
    container: 'bg-light-info-container text-light-on-info-container',
    dot: 'bg-light-info',
  },
  Failed: {
    container: 'bg-light-error-container text-light-on-error-container',
    dot: 'bg-light-error',
  },
  Critical: {
    container: 'bg-light-error-container text-light-on-error-container',
    dot: null,
  },
  High: {
    container: 'bg-light-warning-container text-light-on-warning-container',
    dot: null,
  },
  Medium: {
    container: 'bg-light-info-container text-light-on-info-container',
    dot: null,
  },
  Low: {
    container: 'bg-warm-beige text-dark-text',
    dot: null,
  },
  Connected: {
    container: 'bg-deep-forest text-cream',
    dot: 'bg-soft-sage',
  },
  Paused: {
    container: 'bg-sand text-dark-text',
    dot: 'bg-light-on-surface-variant',
  },
};

export function StatusBadge({ label, showDot = true, className = '' }) {
  const style = STATUS_STYLES[label] || {
    container: 'bg-warm-beige text-dark-text',
    dot: 'bg-light-on-surface-variant',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full whitespace-nowrap font-label text-label-sm shrink-0 ${style.container} ${className}`}
    >
      {showDot && style.dot ? (
        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      ) : null}
      <span>{label}</span>
    </span>
  );
}
