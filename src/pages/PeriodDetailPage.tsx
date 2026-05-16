import { Link, Navigate, useParams } from "react-router-dom";
import InfoArticleBlock from "../components/InfoArticleBlock";
import ReformCard from "../components/ReformCard";
import ReformerCard from "../components/ReformerCard";
import Timeline from "../components/Timeline";
import { getPeriod, getReformer, periods, reformers, reforms, reformsByPeriod } from "../data/catalog";

export default function PeriodDetailPage() {
  const { id } = useParams();
  const period = id ? getPeriod(id) : undefined;

  if (!period) {
    return <Navigate to="/periods" replace />;
  }

  const periodReforms = reformsByPeriod(period.id);
  const periodReformers = reformers.filter((reformer) => reformer.periodId === period.id);

  return (
    <div className="space-y-8">
      <Link to="/periods" className="text-sm font-semibold text-copper hover:text-ink">
        Назад к периодам
      </Link>

      <section className="panel overflow-hidden">
        <div className="h-3" style={{ backgroundColor: period.accent }} />
        <div className="p-6">
          <p className="eyebrow">{period.years}</p>
          <h1 className="mt-2 text-4xl font-black">{period.title}</h1>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-ink/70">{period.summary}</p>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="panel p-5">
          <p className="eyebrow">проблемы эпохи</p>
          <h2 className="mt-1 text-2xl font-black">Что требовало реформ</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-ink/75">
            {(period.keyProblems ?? []).map((problem) => (
              <li key={problem} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: period.accent }} />
                <span>{problem}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-5">
          <InfoArticleBlock title="Логика реформ периода" text={period.reformLogic} />
          <InfoArticleBlock title="Почему период важен" text={period.importance} />
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-3xl font-black">Реформы периода</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {periodReforms.map((reform) => (
            <ReformCard
              key={reform.id}
              reform={reform}
              reformer={getReformer(reform.reformerId)}
              period={period}
            />
          ))}
        </div>
      </section>

      {periodReformers.length > 0 && (
        <section>
          <h2 className="mb-5 text-3xl font-black">Реформаторы периода</h2>
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {periodReformers.map((reformer) => (
              <ReformerCard
                key={reformer.id}
                reformer={reformer}
                reforms={reforms.filter((reform) => reform.reformerId === reformer.id)}
                period={period}
              />
            ))}
          </div>
        </section>
      )}

      <section className="panel p-5">
        <h2 className="mb-5 text-3xl font-black">Шкала внутри периода</h2>
        <Timeline reforms={periodReforms} reformers={reformers} periods={periods} />
      </section>
    </div>
  );
}
