import * as React from "react";

export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
};

export function KirokuMark({ size = 38, className = "" }: IconProps) {
  const clipId = React.useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="64" height="64" rx="16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" rx="16" fill="var(--accent)" />
        <circle cx="32" cy="14" r="5.5" fill="#F9F8FF" />
        <path
          d="M10 23.5Q32 28.5 54 23.5L51 30.2Q32 33.4 13 30.2Z"
          fill="#0E1518"
        />
        <rect x="29.7" y="29" width="4.6" height="7" fill="#0E1518" />
        <rect x="16.5" y="34.8" width="31" height="4.4" rx="1" fill="#0E1518" />
        <path d="M22.2 30.5H27.4L25.8 64H19.4Z" fill="#0E1518" />
        <path d="M36.6 30.5H41.8L44.6 64H38.2Z" fill="#0E1518" />
      </g>
    </svg>
  );
}

export function KirokuLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <KirokuMark size={38} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[21px] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
          kiroku
        </span>
        <span className="mt-0.5 text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--text-muted)]">
          ANIME ARCHIVE
        </span>
      </span>
    </span>
  );
}

/** thesvg.org: home-position */
export function HomePositionIcon({ size = 21, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        <path d="M14.149 4.671L19.649 8.949A3.5 3.5 0 0 1 21 11.712L21 17.5A3.5 3.5 0 0 1 17.5 21L6.5 21A3.5 3.5 0 0 1 3 17.5L3 11.712A3.5 3.5 0 0 1 4.351 8.949L9.851 4.671A3.5 3.5 0 0 1 14.149 4.671Z" />
        <path d="M14.5 15C14.5 16.381 13.381 17.5 12 17.5C10.619 17.5 9.5 16.381 9.5 15C9.5 13.619 10.619 12.5 12 12.5C13.381 12.5 14.5 13.619 14.5 15Z" />
      </g>
    </svg>
  );
}

/** thesvg.org: heart-fill */
export function HeartFillIcon({ size = 21, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M9.525 18.025L3.8 12.3C1.95 10.477 1.927 7.5 3.75 5.65C5.573 3.8 8.55 3.777 10.4 5.6L11.2 6.4A1.131 1.131 0 0 0 12.8 6.4L13.6 5.6C15.45 3.777 18.427 3.8 20.25 5.65C22.073 7.5 22.05 10.477 20.2 12.3L14.475 18.025A3.5 3.5 0 0 1 9.525 18.025Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** thesvg.org: heart outline for toggleable fav button */
export function HeartOutlineIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M9.525 18.025L3.8 12.3C1.95 10.477 1.927 7.5 3.75 5.65C5.573 3.8 8.55 3.777 10.4 5.6L11.2 6.4A1.131 1.131 0 0 0 12.8 6.4L13.6 5.6C15.45 3.777 18.427 3.8 20.25 5.65C22.073 7.5 22.05 10.477 20.2 12.3L14.475 18.025A3.5 3.5 0 0 1 9.525 18.025Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** thesvg.org: calendar-fill */
export function CalendarFillIcon({ size = 21, className, ...props }: IconProps) {
  const maskId = React.useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <path d="M3.5 10L20.5 10" fill="none" stroke="#000" strokeWidth="1.6" />
        </mask>
      </defs>
      <path
        d="M7 5L17 5A3.5 3.5 0 0 1 20.5 8.5L20.5 17A3.5 3.5 0 0 1 17 20.5L7 20.5A3.5 3.5 0 0 1 3.5 17L3.5 8.5A3.5 3.5 0 0 1 7 5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        mask={`url(#${maskId})`}
      />
      <path d="M8 3L8 7" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path d="M16 3L16 7" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** thesvg.org: trending-up-fire-fill */
export function TrendingFireIcon({ size = 21, className, ...props }: IconProps) {
  const maskId = React.useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <path d="M12 19L12 13" fill="none" stroke="#000" strokeWidth="1.6" />
          <path
            d="M9.5 15L11.47 13.03A0.75 0.75 0 0 1 12.53 13.03L14.5 15"
            fill="none"
            stroke="#000"
            strokeWidth="1.6"
          />
        </mask>
      </defs>
      <path
        d="M14.052 6.12C15.821 8.321 18 10.539 18 14.5C18 17.814 15.314 20.5 12 20.5C8.686 20.5 6 17.814 6 14.5C6 12.442 6.706 11.09 7.634 9.959C8.102 9.389 9.073 9.785 9.424 10.434C9.949 11.406 10.987 10.604 10.896 9.503C10.812 8.486 10.716 7.469 10.762 6.452C10.835 4.842 13.042 4.864 14.052 6.12Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.4"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

/** thesvg.org: settings-fill */
export function SettingsFillIcon({ size = 21, className, ...props }: IconProps) {
  const maskId = React.useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="12" cy="12" r="3.4" fill="#000" />
        </mask>
      </defs>
      <path
        d="M10.326 4.185L10.425 3.8A1.626 1.626 0 0 1 12 2.58A1.626 1.626 0 0 1 13.575 3.8L13.674 4.185A1.809 1.809 0 0 0 14.735 5.405A1.806 1.806 0 0 0 16.347 5.289L16.672 5.096A1.629 1.629 0 0 1 18.655 5.345A1.629 1.629 0 0 1 18.904 7.328L18.711 7.653A1.806 1.806 0 0 0 18.595 9.265A1.809 1.809 0 0 0 19.815 10.326L20.2 10.425A1.626 1.626 0 0 1 21.42 12A1.626 1.626 0 0 1 20.2 13.575L19.815 13.674A1.809 1.809 0 0 0 18.595 14.735A1.806 1.806 0 0 0 18.711 16.347L18.904 16.672A1.629 1.629 0 0 1 18.655 18.655A1.629 1.629 0 0 1 16.672 18.904L16.347 18.711A1.806 1.806 0 0 0 14.735 18.595A1.809 1.809 0 0 0 13.674 19.815L13.575 20.2A1.626 1.626 0 0 1 12 21.42A1.626 1.626 0 0 1 10.425 20.2L10.326 19.815A1.809 1.809 0 0 0 9.265 18.595A1.806 1.806 0 0 0 7.653 18.711L7.328 18.904A1.629 1.629 0 0 1 5.345 18.655A1.629 1.629 0 0 1 5.096 16.672L5.289 16.347A1.806 1.806 0 0 0 5.405 14.735A1.809 1.809 0 0 0 4.185 13.674L3.8 13.575A1.626 1.626 0 0 1 2.58 12A1.626 1.626 0 0 1 3.8 10.425L4.185 10.326A1.809 1.809 0 0 0 5.405 9.265A1.806 1.806 0 0 0 5.289 7.653L5.096 7.328A1.629 1.629 0 0 1 5.345 5.345A1.629 1.629 0 0 1 7.328 5.096L7.653 5.289A1.806 1.806 0 0 0 9.265 5.405A1.809 1.809 0 0 0 10.326 4.185Z"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

/** thesvg.org: group-chat-fill */
export function GroupChatFillIcon({ size = 21, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M13 9L18 9A3 3 0 0 1 21 12L21 16.75A1.25 1.25 0 0 1 19.75 18A1.25 1.25 0 0 0 18.5 19.25L18.5 19.75A0.725 0.725 0 0 1 17.263 20.263L15.879 18.879A3 3 0 0 0 13.757 18L12.5 18A2.5 2.5 0 0 1 10 15.5L10 12A3 3 0 0 1 13 9Z"
        fill="currentColor"
      />
      <path
        d="M16 9L16 6.25A2.75 2.75 0 0 0 13.25 3.5L6 3.5A3 3 0 0 0 3 6.5L3 12.75A1.25 1.25 0 0 0 4.25 14A1.25 1.25 0 0 1 5.5 15.25L5.5 15.75A0.725 0.725 0 0 0 6.737 16.263L8.646 14.354A1.207 1.207 0 0 1 9.5 14L10 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** thesvg.org: monitor-play-fill */
export function MonitorPlayIcon({ size = 20, className, ...props }: IconProps) {
  const maskId = React.useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <path
            d="M11.644 7.471L13.866 8.785A1.121 1.121 0 0 1 13.866 10.715L11.644 12.029A1.089 1.089 0 0 1 10 11.091L10 8.409A1.089 1.089 0 0 1 11.644 7.471Z"
            fill="#000"
          />
        </mask>
      </defs>
      <path
        d="M6 3.5L18 3.5A3 3 0 0 1 21 6.5L21 13A3 3 0 0 1 18 16L6 16A3 3 0 0 1 3 13L3 6.5A3 3 0 0 1 6 3.5Z"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
      <path
        d="M8.5 20.5L9.692 16.923A1.35 1.35 0 0 1 10.973 16L13.027 16A1.35 1.35 0 0 1 14.308 16.923L15.5 20.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/** thesvg.org: play-fill */
export function PlayFillIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M9.918 5.945L16.197 10.131A2.246 2.246 0 0 1 16.197 13.869L9.918 18.055A1.877 1.877 0 0 1 7 16.493L7 7.507A1.877 1.877 0 0 1 9.918 5.945Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** thesvg.org: star-fill */
export function StarFillIcon({ size = 15, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M13.25 6L13.793 7.304A3 3 0 0 0 16.332 9.141L17.75 9.25A1.397 1.397 0 0 1 18.577 11.681L17.341 12.793A3 3 0 0 0 16.438 15.75L16.75 17A1.233 1.233 0 0 1 14.891 18.34L13.611 17.525A3 3 0 0 0 10.389 17.525L9.109 18.34A1.233 1.233 0 0 1 7.25 17L7.562 15.75A3 3 0 0 0 6.659 12.793L5.423 11.681A1.397 1.397 0 0 1 6.25 9.25L7.668 9.141A3 3 0 0 0 10.207 7.304L10.75 6A1.354 1.354 0 0 1 13.25 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** thesvg.org: sliders-horizontal-fill */
export function SlidersHorizontalIcon({ size = 19, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M15.2 4.5L16.8 4.5A1.2 1.2 0 0 1 18 5.7L18 8.3A1.2 1.2 0 0 1 16.8 9.5L15.2 9.5A1.2 1.2 0 0 1 14 8.3L14 5.7A1.2 1.2 0 0 1 15.2 4.5Z"
        fill="currentColor"
      />
      <path
        d="M7.2 14.5L8.8 14.5A1.2 1.2 0 0 1 10 15.7L10 18.3A1.2 1.2 0 0 1 8.8 19.5L7.2 19.5A1.2 1.2 0 0 1 6 18.3L6 15.7A1.2 1.2 0 0 1 7.2 14.5Z"
        fill="currentColor"
      />
      <path d="M3 7L21 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 17L21 17" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** thesvg.org: chevron-down */
export function ChevronDownIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M6 9L10.727 13.727A1.8 1.8 0 0 0 13.273 13.727L18 9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** thesvg.org: chevron-left */
export function ChevronLeftIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M15 6L10.273 10.727A1.8 1.8 0 0 0 10.273 13.273L15 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** thesvg.org: chevron-right */
export function ChevronRightIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M9 6L13.727 10.727A1.8 1.8 0 0 1 13.727 13.273L9 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SparklesIcon({ size = 15, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export function SunIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="4.2" fill="currentColor" />
      <path
        d="M12 2.5V5M12 19V21.5M4.5 12H2M22 12H19.5M6.3 6.3L4.6 4.6M19.4 19.4L17.7 17.7M17.7 6.3L19.4 4.6M4.6 19.4L6.3 17.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MoonIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646A9.003 9.003 0 0 0 12 21A9.003 9.003 0 0 0 20.354 15.354Z" />
    </svg>
  );
}

export function MenuIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 7H20M4 12H20M4 17H15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
