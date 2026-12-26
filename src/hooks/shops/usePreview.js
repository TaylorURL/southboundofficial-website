import { useEffect, useState } from 'react';

const STEP_MS = 1800;

// Walks a listing's picture through its colors once, then rests on the first. It only changes the
// picture, never the pick, and it stops for good once `stopped` is true.
export function usePreview(count, stopped) {
  const [step, setStep] = useState(0);
  const running = count > 1 && !stopped && step < count;

  useEffect(() => {
    if (!running || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [running, step]);

  return count ? step % count : 0;
}
