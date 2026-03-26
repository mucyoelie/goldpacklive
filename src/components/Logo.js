import React from 'react';

export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-label="Gold Pack Live logo">
      <rect width="40" height="40" rx="10" fill="#1A56E8" />
      <path d="M10 20L18 12L26 20L18 28L10 20Z" fill="#D4930A" />
      <path d="M20 10L30 20L20 30L27 20L20 10Z" fill="white" opacity="0.75" />
      <circle cx="18" cy="20" r="2.5" fill="white" />
    </svg>
  );
}
