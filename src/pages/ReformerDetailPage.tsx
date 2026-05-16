import { Link, Navigate, useParams } from "react-router-dom";
import FactList from "../components/FactList";
import InfoArticleBlock from "../components/InfoArticleBlock";
import ReformCard from "../components/ReformCard";
import { getPeriod, getReformer, reformers, reformsByReformer } from "../data/catalog";

export default function ReformerDetailPage() {
  const { id } = useParams();
  const reformer = id ? getReformer(id) : undefined;

  if (!reformer) {
    return <Navigate to="/reformers" replace />;
  }

  const period = getPeriod(reformer.periodId);
  const mainReforms = reformsByReformer(reformer.id);

  return (
    <div className="space-y-8">
      <Link to="/reformers" className="text-sm font-semibold text-copper hover:text-ink">
        Назад к реформаторам
      </Link>

      <section className="panel grid gap-6 p-6 lg:grid-cols-[12rem_1fr]">
        <div
          className="grid aspect-square w-full max-w-48 place-items-center rounded-lg text-5xl font-black text-white"
          style={{ backgroundColor: period?.accent ?? "#172033" }}
        >
          {reformer.portraitLabel}
        </div>
        <div>
          <p className="eyebrow">{reformer.lifeYears}</p>
          <h1 className="mt-2 text-4xl font-black">{reformer.name}</h1>
          {period && (
            <Link
              to={`/periods/${period.id}`}
              className="mt-3 inline-flex rounded-md border border-ink/10 bg-white px-3 py-1 text-sm font-semibold text-ink/70 hover:border-copper hover:text-copper"
            >
              {period.title}
            </Link>
          )}
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">{reformer.role}</p>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <InfoArticleBlock eyebrow="биография" title="Исторический путь" text={reformer.biography} />
        <InfoArticleBlock
          eyebrow="вклад"
          title="Польза и вклад в историю реформ"
          text={reformer.contribution}
        />
      </section>

      <InfoArticleBlock
        eyebrow="оценка"
        title="Почему оценка неоднозначна"
        text={reformer.historicalDebate}
      />

      <FactList title="Интересные факты о реформаторе" facts={reformer.interestingFacts} />

      <section>
        <h2 className="mb-5 text-3xl font-black">Главные реформы</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {mainReforms.map((reform) => (
            <ReformCard key={reform.id} reform={reform} reformer={reformer} period={period} />
          ))}
        </div>
      </section>

      <section className="panel p-5">
        <h2 className="text-xl font-bold">Другие реформаторы периода</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {reformers
            .filter((item) => item.periodId === reformer.periodId && item.id !== reformer.id)
            .map((item) => (
              <Link
                key={item.id}
                to={`/reformers/${item.id}`}
                className="rounded-md border border-ink/10 bg-white px-3 py-1 text-sm font-semibold hover:border-copper hover:text-copper"
              >
                {item.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
