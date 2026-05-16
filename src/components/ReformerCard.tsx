import { Link } from "react-router-dom";
import type { Period } from "../types/period";
import type { Reform } from "../types/reform";
import type { Reformer } from "../types/reformer";

type ReformerCardProps = {
  reformer: Reformer;
  reforms: Reform[];
  period?: Period;
};

export default function ReformerCard({ reformer, reforms, period }: ReformerCardProps) {
  return (
    <article className="panel flex h-full flex-col gap-4 p-5">
      <div className="flex items-start gap-4">
        <div
          className="grid h-16 w-16 shrink-0 place-items-center rounded-lg text-lg font-black text-white"
          style={{ backgroundColor: period?.accent ?? "#172033" }}
        >
          {reformer.portraitLabel}
        </div>
        <div>
          <p className="text-sm font-semibold text-ink/60">{reformer.lifeYears}</p>
          <Link to={`/reformers/${reformer.id}`}>
            <h2 className="text-xl font-bold leading-snug hover:text-copper">{reformer.name}</h2>
          </Link>
          {period && (
            <Link to={`/periods/${period.id}`} className="text-sm text-ink/60 hover:text-copper">
              {period.title}
            </Link>
          )}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-ink/70">
          Главные реформы
        </h3>
        <div className="flex flex-wrap gap-2">
          {reforms.map((reform) => (
            <Link
              key={reform.id}
              to={`/reforms/${reform.id}`}
              className="rounded-md border border-ink/10 bg-white px-3 py-1 text-sm font-semibold text-ink/75 hover:border-copper hover:text-copper"
            >
              {reform.title}
            </Link>
          ))}
        </div>
      </div>

      <p className="text-sm leading-6 text-ink/75">
        <span className="font-semibold text-ink">Роль: </span>
        {reformer.role}
      </p>

      {reformer.contribution && (
        <p className="text-sm leading-6 text-ink/75">
          <span className="font-semibold text-ink">Вклад: </span>
          {reformer.contribution}
        </p>
      )}

      <Link
        to={`/reformers/${reformer.id}`}
        className="mt-auto inline-flex w-fit rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-copper"
      >
        О реформаторе
      </Link>
    </article>
  );
}
