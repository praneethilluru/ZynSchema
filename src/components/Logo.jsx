import { useId } from "react";

export default function Logo({
  showText = true,
  iconSize = 34,
  textClassName = "text-xl",
  dark = false,
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const bgGradId = `zyn-bg-${uid}`;
  const topFacetId = `zyn-top-${uid}`;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-xs"
      >
        <defs>
          <linearGradient
            id={bgGradId}
            x1="2"
            y1="2"
            x2="38"
            y2="38"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient
            id={topFacetId}
            x1="8"
            y1="6"
            x2="32"
            y2="20"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="10" fill={`url(#${bgGradId})`} />
        <path
          d="M20 7.5L30.8 13.75L20 20L9.2 13.75L20 7.5Z"
          fill={`url(#${topFacetId})`}
        />
        <path
          d="M9.2 13.75L20 20V32.5L9.2 26.25V13.75Z"
          fill="#FFFFFF"
          fillOpacity="0.32"
        />
        <path
          d="M30.8 13.75L20 20V32.5L30.8 26.25V13.75Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        <path
          d="M20 7.5L30.8 13.75V26.25L20 32.5L9.2 26.25V13.75L20 7.5ZM9.2 13.75L20 20M30.8 13.75L20 20M20 20V32.5"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="20" cy="13.75" r="2.1" fill="#4F46E5" />
        <circle cx="14.6" cy="23.1" r="2.1" fill="#FFFFFF" />
        <circle cx="25.4" cy="23.1" r="2.1" fill="#FFFFFF" />
        <path
          d="M20 13.75L14.6 23.1M20 13.75L25.4 23.1"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
      </svg>
      {showText && (
        <span
          className={`zyn-display font-bold leading-none tracking-[-0.03em] ${textClassName}`}
        >
          <span className={dark ? "text-slate-50" : "text-zinc-900"}>Zyn</span>
          <span className="bg-linear-to-r from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">
            Schema
          </span>
        </span>
      )}
    </span>
  );
}
