// Brand logo (HR globe emblem) — navbar, footer aur jahan bhi brand dikhana ho
export default function Logo({ size = 52, className = '', alt = 'Hotel Pak Heritage logo' }) {
  return (
    <img
      src="/logo.webp"
      alt={alt}
      width={size}
      height={size}
      className={`logo-mark ${className}`.trim()}
      decoding="async"
    />
  );
}
