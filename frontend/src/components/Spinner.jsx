import React from 'react';

export function Spinner({ size = 20, color = '#38bdf8' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ animation: 'spin 0.8s linear infinite' }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeWidth="2.5"
        strokeOpacity="0.2"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="relative">
        <div
          className="w-12 h-12 rounded-full border-2 border-sky-500/20"
          style={{ animation: 'spin 1.2s linear infinite' }}
        />
        <div
          className="absolute inset-0 w-12 h-12 rounded-full border-t-2 border-sky-400"
          style={{ animation: 'spin 0.8s linear infinite' }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
      <p className="text-slate-500 text-sm font-mono">Loading...</p>
    </div>
  );
}
