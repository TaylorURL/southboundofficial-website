import { useEffect, useRef, useState } from 'react';
import Plate from '@components/photos/Plate.jsx';

// A failed photo gets one retry (a cancelled request looks like a missing file), then the drawn plate.
// `data-recovers` makes the page's reporter hold the first error until `tell` reports how it ended.
export default function Photo({ image, plate, className = '', plateClassName = '' }) {
  const [state, setState] = useState('first');
  const [shown, setShown] = useState(image.src);
  // The absolute URL the browser asked for: the key the held report is filed under.
  const asked = useRef(image.src);

  // Reset during render, not in an effect: an effect also runs on first mount and
  // would wipe a failure the prerendered page already hit.
  if (shown !== image.src) {
    setShown(image.src);
    setState('first');
  }

  const failed = (node) => {
    if (node && node.src) asked.current = node.src;
    setState((current) => (current === 'retry' ? 'failed' : 'waiting'));
  };

  const arrived = (node) => {
    if (node && node.src) asked.current = node.src;
    tell('recovered', asked.current);
  };

  useEffect(() => {
    if (state !== 'waiting') return undefined;
    const timer = setTimeout(() => setState('retry'), 500);
    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    if (state !== 'failed') return;
    tell('failed', asked.current);
  }, [state]);

  if (state === 'failed') return <Plate name={plate} className={plateClassName} />;

  return (
    <img
      key={state === 'retry' ? 'retry' : 'first'}
      ref={(node) => {
        if (!node) return;
        if (node.complete && node.naturalWidth === 0) failed(node);
        else if (node.complete) arrived(node);
      }}
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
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
