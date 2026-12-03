export function LegalPage({ title, updated, children }) {
  return (
    <article className="px-5 pb-24 pt-14 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        <p className="label text-bone-300">SouthBound</p>
        <h1 className="slant mt-4 text-6xl sm:text-7xl">{title}</h1>
        <p className="label mt-6 text-bone-500">
          Last Updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
        <div className="mt-10">{children}</div>
      </div>
    </article>
  );
}

function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { dateStyle: 'long' });
}
