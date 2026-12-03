// A detail that is not settled yet shows as a marked gap, never as a guess.
export function Fill({ value, missing }) {
  if (value) return value;
  return (
    <mark className="rounded bg-signal-500/20 px-1.5 py-0.5 font-mono text-[0.85em] text-signal-400">
      {missing}
    </mark>
  );
}
