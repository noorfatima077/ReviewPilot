import React from 'react';
import { Info, X } from 'lucide-react';

export function ToastBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-md bg-deep-forest/95 dark:bg-dark-sidebar/95 backdrop-blur-md text-cream border border-white/20 rounded-md px-4 py-3 shadow-2xl flex items-start gap-3"
    >
      <Info className="w-4 h-4 text-soft-sage shrink-0 mt-0.5" aria-hidden="true" />
      <p className="font-body text-body-sm text-cream flex-1">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-muted-beige hover:text-cream transition-colors"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
