import React from 'react';

interface GaSpinnerProps {
  size?: number;
  width?: number;
  className?: string;
}

/** Vuetify v-progress-circular indeterminate replica. */
export const GaSpinner: React.FC<GaSpinnerProps> = ({ size = 36, width = 4, className }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    className={['ga-circular', className].filter(Boolean).join(' ')}
    role="progressbar"
    aria-label="loading"
  >
    <circle
      cx="24"
      cy="24"
      r="20"
      fill="none"
      stroke="currentColor"
      strokeWidth={(width * 48) / size}
      strokeLinecap="round"
    />
  </svg>
);
