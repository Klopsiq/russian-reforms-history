import { Link } from "react-router-dom";
import { getSphereStyle } from "../constants/reformVisuals";
import type { Period } from "../types/period";
import type { Reform } from "../types/reform";
import type { Reformer } from "../types/reformer";
import Badge from "./Badge";

type TimelineProps = {
  reforms: Reform[];
  reformers: Reformer[];
  periods: Period[];
  grouped?: boolean;
};

export default function Timeline({ reforms, reformers, periods, grouped = true }: TimelineProps) {
  const sorted = [...reforms].sort((a, b) => a.startYear - b.startYear);
  const periodOrder = periods.filter((period) =>
    sorted.some((reform) => reform.periodId === period.id)
  );

  return (
    <div className="space-y-8">
      {(grouped ? periodOrder : [{ id: "all", title: "", years: "", accent: "#172033" } as Period]).map(
        (periodGroup) => {
          const groupReforms = grouped
            ? sorted.filter((reform) => reform.periodId === periodGroup.id)
            : sorted;

          return (
            <section key={periodGroup.id} className="relative">
              {grouped && (
                <div className="mb-4 flex flex-col gap-2 border-l-4 pl-4" style={{ borderColor: periodGroup.accent }}>
                  <p className="text-sm font-black uppercase tracking-wide text-ink/50">
                    {periodGroup.years}
                  </p>
                  <h2 className="text-2xl font-black">{periodGroup.title}</h2>
                </div>
              )}

              <div className="relative space-y-4">
                <div className="absolute left-4 top-0 hidden h-full w-px bg-ink/20 md:block" />
                {groupReforms.map((reform) => (
                  <TimelineItem
                    key={reform.id}
                    reform={reform}
                    reformer={reformers.find((item) => item.id === reform.reformerId)}
                    period={periods.find((item) => item.id === reform.periodId)}
                  />
                ))}
              </div>
            </section>
          );
        }
      )}
    </div>
  );
}

function TimelineItem({
  reform,
  reformer,
  period
}: {
  reform: Reform;
  reformer?: Reformer;
  period?: Period;
}) {
  const style = getSphereStyle(reform.sphere);

  return (
    <article className="relative md:pl-12">
      <span
        className="absolute left-1 top-6 hidden h-7 w-7 rounded-full border-4 border-paper md:block"
        style={{ backgroundColor: style.color }}
      />
      <Link
        to={`/reforms/${reform.id}`}
        className="panel grid gap-4 p-5 transition hover:-translate-y-0.5 hover:border-copper/40 lg:grid-cols-[9rem_1fr_9rem]"
      >
        <div>
          <p className="text-2xl font-black text-ink">{reform.years}</p>
          <p className="text-sm font-semibold text-ink/60">{reform.century} век</p>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-black">{reform.title}</h3>
            <Badge color={style.color}>{style.short}</Badge>
          </div>
          <p className="mt-1 text-sm leading-6 text-ink/70">
            {period?.title} · {reformer?.name}
          </p>
          <div className="mt-4 grid gap-2 text-sm lg:grid-cols-3">
            <FormulaStep title="Проблема" value={reform.causes[0]} />
            <FormulaStep title="Решение" value={reform.measures[0]} />
            <FormulaStep title="Итог" value={reform.shortResult ?? reform.consequences[0]} />
          </div>
        </div>
        <div
          className="flex h-full min-h-20 items-center justify-center rounded-lg px-3 text-center text-sm font-black"
          style={{ backgroundColor: style.tint, color: style.color }}
        >
          {reform.sphere}
        </div>
      </Link>
    </article>
  );
}

function FormulaStep({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-md border border-ink/10 bg-white/70 p-3">
      <div className="text-[0.68rem] font-black uppercase tracking-wide text-ink/45">{title}</div>
      <div className="mt-1 leading-5 text-ink/75">{value}</div>
    </div>
  );
}
