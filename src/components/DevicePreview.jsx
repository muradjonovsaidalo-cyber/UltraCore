import React from 'react';

function DevicePreview({ type, colorHex = '#1e2433', large = false }) {
  const sizeClass = large ? 'device-svg device-svg-large' : 'device-svg';

  if (type === 'smartphone') {
    return (
      <svg viewBox="0 0 220 140" className={sizeClass} aria-hidden="true">
        <defs>
          <linearGradient id="phoneGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <rect
          x="76"
          y="8"
          width="68"
          height="124"
          rx="13"
          fill={colorHex}
          stroke="#64748b"
          strokeWidth="2.2"
        />
        <rect
          x="82"
          y="16"
          width="56"
          height="108"
          rx="8"
          fill="url(#phoneGlow)"
        />
        <rect x="99" y="20" width="22" height="4" rx="2" fill="#090b10" />
        <circle
          cx="110"
          cy="68"
          r="15"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="1.5"
          strokeOpacity="0.75"
        />
        <circle cx="110" cy="68" r="5" fill="#00e5ff" />
      </svg>
    );
  }

  if (type === 'tablet') {
    return (
      <svg viewBox="0 0 220 140" className={sizeClass} aria-hidden="true">
        <defs>
          <linearGradient id="tabletGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <rect
          x="36"
          y="14"
          width="148"
          height="112"
          rx="10"
          fill={colorHex}
          stroke="#64748b"
          strokeWidth="2.2"
        />
        <rect
          x="44"
          y="22"
          width="132"
          height="96"
          rx="5"
          fill="url(#tabletGlow)"
        />
        <circle cx="110" cy="18" r="2" fill="#00e5ff" />
        <path
          d="M66 86 L92 60 L118 76 L152 46"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'laptop') {
    return (
      <svg viewBox="0 0 220 140" className={sizeClass} aria-hidden="true">
        <defs>
          <linearGradient id="laptopGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <rect
          x="40"
          y="18"
          width="140"
          height="86"
          rx="8"
          fill={colorHex}
          stroke="#64748b"
          strokeWidth="2.2"
        />
        <rect
          x="48"
          y="26"
          width="124"
          height="70"
          rx="4"
          fill="url(#laptopGlow)"
        />
        <path
          d="M22 108 H198 L188 123 H32 Z"
          fill={colorHex}
          stroke="#64748b"
          strokeWidth="1.8"
        />
        <rect
          x="92"
          y="112"
          width="36"
          height="4"
          rx="2"
          fill="#00e5ff"
          fillOpacity="0.7"
        />
        <path
          d="M68 64 L95 46 L122 66 L152 42"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 140" className={sizeClass} aria-hidden="true">
      <defs>
        <linearGradient id="pcGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect
        x="70"
        y="12"
        width="80"
        height="116"
        rx="8"
        fill={colorHex}
        stroke="#64748b"
        strokeWidth="2.2"
      />
      <rect x="81" y="22" width="58" height="78" rx="4" fill="url(#pcGlow)" />
      <circle
        cx="110"
        cy="47"
        r="14"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="1.5"
        strokeOpacity="0.75"
      />
      <circle cx="110" cy="47" r="4" fill="#00e5ff" />
      <circle
        cx="110"
        cy="80"
        r="11"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      <rect x="85" y="108" width="50" height="6" rx="3" fill="#334155" />
      <circle cx="130" cy="111" r="2.2" fill="#00e5ff" />
    </svg>
  );
}

export default DevicePreview;
