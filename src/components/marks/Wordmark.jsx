export function Wordmark({ className = '', eager = false, alt = 'SouthBound' }) {
  return (
    <img
      src="/brand/southbound-wordmark-1280.webp"
      srcSet="/brand/southbound-wordmark-640.webp 640w, /brand/southbound-wordmark-1280.webp 1280w"
      sizes="(max-width: 640px) 90vw, 720px"
      width="1280"
      height="385"
      alt={alt}
      fetchPriority={eager ? 'high' : undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-auto object-contain ${className}`}
    />
  );
}
