import React from 'react';
import {
  AlertCircle,
  BellOff,
  Bug,
  CheckCircle2,
  GitPullRequest,
  ShieldAlert,
  Target,
  Timer,
} from 'lucide-react';

const ICON_MAP = {
  'git-pull-request': { Icon: GitPullRequest, color: 'text-sage-green dark:text-soft-sage' },
  bug: { Icon: Bug, color: 'text-sage-green dark:text-soft-sage' },
  'shield-alert': { Icon: ShieldAlert, color: 'text-light-error dark:text-dark-error' },
  timer: { Icon: Timer, color: 'text-sage-green dark:text-soft-sage' },
  'check-circle-2': { Icon: CheckCircle2, color: 'text-light-success dark:text-soft-sage' },
  'alert-circle': { Icon: AlertCircle, color: 'text-light-error dark:text-dark-error' },
  'bell-off': { Icon: BellOff, color: 'text-light-warning dark:text-dark-warning' },
  target: { Icon: Target, color: 'text-sage-green dark:text-soft-sage' },
};

const DELTA_TONE_CLASSES = {
  success: 'text-light-success dark:text-soft-sage',
  error: 'text-light-error dark:text-dark-error',
  muted: 'text-light-on-surface-variant dark:text-muted-beige',
};

export function MetricCard({ label, value, delta, deltaTone = 'muted', icon }) {
  const iconEntry = ICON_MAP[icon] || ICON_MAP['git-pull-request'];
  const IconComponent = iconEntry.Icon;

  return (
    <article className="h-full bg-cream/85 dark:bg-deep-forest/65 backdrop-blur-md border border-muted-beige/70 dark:border-white/15 rounded-md p-5 shadow-lg flex flex-col justify-between gap-3">
      <header className="flex items-center justify-between gap-2">
        <h3 className="font-label text-label-lg text-light-on-surface-variant dark:text-muted-beige">
          {label}
        </h3>
        <IconComponent className={`w-4 h-4 ${iconEntry.color}`} aria-hidden="true" />
      </header>
      <div className="flex items-center justify-between gap-2">
        <p className="font-headline text-headline-lg text-dark-text dark:text-cream tabular-nums">
          {value}
        </p>
        <span
          className={`font-label text-label-sm tabular-nums ${
            DELTA_TONE_CLASSES[deltaTone] || DELTA_TONE_CLASSES.muted
          }`}
        >
          {delta}
        </span>
      </div>
    </article>
  );
}
