// Real radio buttons under the styling, so arrow keys and screen readers work as on any form.
export default function OptionPicker({ name, legend, options, value, onPick }) {
  const picked = options.find((option) => option.id === value);
  return (
    <fieldset className="mt-6">
      <legend className="text-sm text-bone-300">
        {legend}
        {picked ? <span className="font-semibold text-bone-50">: {picked.label}</span> : null}
      </legend>
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((option) => (
          <label key={option.id} className="tap relative">
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={option.id === value}
              onChange={() => onPick(option.id)}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            {option.swatch ? (
              <>
                <span
                  aria-hidden="true"
                  style={{ background: option.swatch }}
                  className="block h-11 w-11 rounded-full border border-bone-500 ring-signal-500 ring-offset-4 ring-offset-ink-900 peer-checked:ring-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-signal-500"
                />
                <span className="sr-only">{option.label}</span>
              </>
            ) : (
              <span className="flex h-11 min-w-11 items-center justify-center border border-bone-50/30 px-4 text-sm font-semibold peer-checked:border-signal-500 peer-checked:bg-signal-500 peer-checked:text-on-signal peer-hover:border-bone-50 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-500">
                {option.label}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
