import React from 'react';

export function BrandLogo({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3c2 3 2 6 0 9c-2-3-2-6 0-9Z" />
      <path d="M12 12c3-2 6-2 9 0c-3 2-6 2-9 0Z" />
      <path d="M12 12c2 3 2 6 0 9c-2-3-2-6 0-9Z" />
      <path d="M3 12c3-2 6-2 9 0c-3 2-6 2-9 0Z" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}
