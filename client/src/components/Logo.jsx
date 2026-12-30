export function LogoMark({ size = 36, className = '' }) {
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect className="logo-tile" width="48" height="48" rx="4" />
      <path className="logo-stem" d="M10 10h7v28h-7z" />
      <path className="logo-bowl" d="M20 10h11l8 8v4l-6 6 6 6v4h-6l-10-10h-3v-6h9l3-3-3-3h-9z" />
      <path className="logo-bowl" d="M20 33h5v5h-5z" />
    </svg>
  );
}

export default function Logo({ size = 36 }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">ResumeLint</span>
    </span>
  );
}
