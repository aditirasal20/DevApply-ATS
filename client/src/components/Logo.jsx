export function LogoMark({ size = 36, className = '' }) {
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect className="logo-tile" width="48" height="48" rx="4" />
      <path className="logo-stem" d="M10 10h7v28h-7z" />
      <path className="logo-bowl" d="M20 10h10l9 9v10l-9 9H20v-7h7l5-5v-4l-5-5h-7z" />
      <path className="logo-bowl" d="M20 21h6v6h-6z" />
    </svg>
  );
}

export default function Logo({ size = 36 }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo-word">DevApply</span>
    </span>
  );
}
