export function Clause({ title, children }) {
  return (
    <section className="border-t border-bone-50/10 py-8">
      <h2 className="slant text-3xl sm:text-4xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-bone-100">{children}</div>
    </section>
  );
}
