import { Link } from "react-router-dom";
import { getSphereColor } from "../constants/reformVisuals";
import type { Period } from "../types/period";
import type { Reform } from "../types/reform";
import type { Reformer } from "../types/reformer";
import Badge from "./Badge";
import CauseEffectBlock from "./CauseEffectBlock";

type ReformCardProps = {
  reform: Reform;
  reformer?: Reformer;
  period?: Period;
  compact?: boolean;
};

export default function ReformCard({ reform, reformer, period, compact = false }: ReformCardProps) {
  const color = getSphereColor(reform.sphere);

  return (
    <article className="panel flex h-full flex-col overflow-hidden">
      <div className="h-2" style={{ backgroundColor: color }} />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink/60">{reform.years}</p>
            <Link to={`/reforms/${reform.id}`} className="mt-1 block">
              <h2 className="text-xl font-bold leading-snug text-ink hover:text-copper">
                {reform.title}
              </h2>
            </Link>
          </div>
          <Badge color={color}>{reform.sphere}</Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge subtle>{reform.century} век</Badge>
          {period && <Badge subtle>{period.title}</Badge>}
        </div>

        <div className="grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
          <div>
            <span className="font-semibold text-ink">Реформатор: </span>
            {reformer ? (
              <Link className="hover:text-copper" to={`/reformers/${reformer.id}`}>
                {reformer.name}
              </Link>
            ) : (
              "не указан"
            )}
          </div>
          <div>
            <span className="font-semibold text-ink">Период: </span>
            {period ? (
              <Link className="hover:text-copper" to={`/periods/${period.id}`}>
                {period.title}
              </Link>
            ) : (
              "не указан"
            )}
          </div>
        </div>

        {compact && (
          <p className="text-sm leading-6 text-ink/75">
            {reform.shortResult ?? reform.significance}
          </p>
        )}

        {!compact && (
          <>
            <CauseEffectBlock
              causes={reform.causes.slice(0, 2)}
              measures={reform.measures.slice(0, 2)}
              consequences={reform.consequences.slice(0, 2)}
            />
            <p className="text-sm leading-6 text-ink/75">
              <span className="font-semibold text-ink">Значение: </span>
              {reform.significance}
            </p>
          </>
        )}

        <Link
          to={`/reforms/${reform.id}`}
          className="mt-auto inline-flex w-fit items-center rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-copper"
        >
          Подробнее
        </Link>
      </div>
    </article>
  );
}
