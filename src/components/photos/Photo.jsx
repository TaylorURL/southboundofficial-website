import { useEffect, useRef, useState } from 'react';
import Plate from '@components/photos/Plate.jsx';

// Spaced waits in ms: a reset connection drops every photo in flight at once, so a retry only
// helps after the browser has had time to open a new connection. Only the last failure is shown.
const WAITS = [500, 2500];

export default function Photo({
  image,
  plate,
  alt = '',
  eager = false,
  className = '',
  plateClassName = '',
}) {
  // Which try is on screen: 0 is the first ask, WAITS.length is one try past the last.
  const [tries, setTries] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [shown, setShown] = useState(image.src);
  // The absolute URL the browser asked for: the key the held report is filed under.
  const asked = useRef(image.src);

  // Reset during render, not in an effect: an effect also runs on first mount and
  // would wipe a failure the prerendered page already hit.
  if (shown !== image.src) {
    setShown(image.src);
    setTries(0);
    setWaiting(false);
  }

  const failed = (node) => {
    if (node && node.src) asked.current = node.src;
    setWaiting(true);
  };

  const arrived = (node) => {
    if (node && node.src) asked.current = node.src;
    tell('recovered', asked.current);
  };

  const spent = waiting && tries >= WAITS.length;

  useEffect(() => {
    if (!waiting) return undefined;
    if (tries >= WAITS.length) {
      tell('failed', asked.current);
      return undefined;
    }
    const timer = setTimeout(() => {
      setWaiting(false);
      setTries(tries + 1);
    }, WAITS[tries]);
    return () => clearTimeout(timer);
  }, [waiting, tries]);

  if (spent) return <Plate name={plate} className={plateClassName} />;

  return (
    <img
      key={tries}
      ref={(node) => {
        if (!node) return;
        if (node.complete && node.naturalWidth === 0) failed(node);
        else if (node.complete) arrived(node);
      }}
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      // `eager` is for pages whose subject is their photos: lazy ones are asked for after layout,
      // last of all, where an interruption lands; eager starts them with the document.
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      // Makes the page's reporter hold the first error until `tell` reports how it ended.
      data-recovers=""
      className={className}
      onLoad={(event) => arrived(event.currentTarget)}
      onError={(event) => failed(event.currentTarget)}
    />
  );
}

// The reporter is an inline script in index.html; the guard is for the server render, which has no window.
function tell(outcome, url) {
  if (typeof window === 'undefined') return;
  const reporter = window.__reporter;
  if (reporter && typeof reporter[outcome] === 'function') reporter[outcome](url);
}
