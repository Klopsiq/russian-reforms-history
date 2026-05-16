type FactListProps = {
  title: string;
  facts?: string[];
};

export default function FactList({ title, facts }: FactListProps) {
  if (!facts || facts.length === 0) {
    return null;
  }

  return (
    <section className="panel p-5">
      <p className="eyebrow">детали</p>
      <h2 className="mt-1 text-2xl font-black">{title}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {facts.map((fact, index) => (
          <article key={fact} className="rounded-lg border border-ink/10 bg-white p-4">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-copper/10 text-sm font-black text-copper">
              {index + 1}
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/75">{fact}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
