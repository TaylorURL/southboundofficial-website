import { ENTRY_STEPS } from '@constants/giveaways/GiveawayConstants.js';

export function EntrySteps() {
  return (
    <ol className="mt-8 grid w-full max-w-2xl grid-cols-3">
      {ENTRY_STEPS.map((step, i) => (
        <li key={step} className="relative flex flex-col items-center pt-5">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-signal-500" />
          <span
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 h-4 w-1 -translate-x-1/2 bg-signal-500"
          />
          <span className="font-mono text-[11px] font-bold uppercase tracking-label text-bone-50 sm:text-xs">
            Step {i + 1}
          </span>
          <span className="slant glow mt-1 text-2xl text-signal-500 sm:text-3xl">{step}</span>
        </li>
      ))}
    </ol>
  );
}
