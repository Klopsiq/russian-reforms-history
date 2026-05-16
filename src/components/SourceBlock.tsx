import type { ReformSource } from "../types/source";
import Badge from "./Badge";

type SourceBlockProps = {
  sources: ReformSource[];
};

export default function SourceBlock({ sources }: SourceBlockProps) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <section className="panel p-5">
      <p className="eyebrow">источники</p>
      <h2 className="mt-1 text-2xl font-black">Документы эпохи</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/70">
        Этот блок показывает, на какие документы или исторические источники можно опереться
        при изучении реформы.
      </p>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {sources.map((source) => (
          <article key={source.id} className="rounded-lg border border-ink/10 bg-white p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge subtle>{source.type}</Badge>
              <Badge subtle>{source.year}</Badge>
            </div>
            <h3 className="text-lg font-black">{source.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/75">{source.description}</p>
            {source.url && (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-bold text-copper hover:text-ink"
              >
                Открыть источник
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
