export function Monogram({ className = '', alt = 'SB' }) {
  return (
    <img
      src="/brand/sb-mark-320.webp"
      srcSet="/brand/sb-mark-160.webp 160w, /brand/sb-mark-320.webp 320w, /brand/sb-mark-640.webp 640w"
      sizes="(max-width: 640px) 40vw, 240px"
      width="320"
      height="244"
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-auto object-contain ${className}`}
    />
  );
}
