import { Link, Navigate, useParams } from "react-router-dom";
import { getSphereColor } from "../constants/reformVisuals";
import Badge from "../components/Badge";
import BeforeAfterBlock from "../components/BeforeAfterBlock";
import CauseEffectBlock from "../components/CauseEffectBlock";
import EvaluationBlock from "../components/EvaluationBlock";
import FactList from "../components/FactList";
import InfoArticleBlock from "../components/InfoArticleBlock";
import ReformCard from "../components/ReformCard";
import SourceBlock from "../components/SourceBlock";
import {
  getPeriod,
  getReform,
  getReformer,
  glossaryTermsByReform,
  reforms,
  sourcesByReform
} from "../data/catalog";

export default function ReformDetailPage() {
  const { id } = useParams();
  const reform = id ? getReform(id) : undefined;

  if (!reform) {
    return <Navigate to="/reforms" replace />;
  }

  const reformer = getReformer(reform.reformerId);
  const period = getPeriod(reform.periodId);
  const sources = sourcesByReform(reform.id);
  const relatedTerms = glossaryTermsByReform(reform.id);
  const related = reforms
    .filter(
      (item) =>
        item.id !== reform.id &&
        (item.reformerId === reform.reformerId || item.periodId === reform.periodId)
    )
    .slice(0, 3);
  const color = getSphereColor(reform.sphere);

  return (
    <div className="space-y-8">
      <Link to="/reforms" className="text-sm font-semibold text-copper hover:text-ink">
        Назад к реформам
      </Link>

      <section className="panel overflow-hidden">
        <div className="h-3" style={{ backgroundColor: color }} />
        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_18rem]">
          <div>
            <p className="eyebrow">{reform.years}</p>
            <h1 className="mt-2 text-4xl font-black leading-tight">{reform.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/70">{reform.significance}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge color={color}>{reform.sphere}</Badge>
              <Badge subtle>{reform.century} век</Badge>
              {period && <Badge subtle>{period.title}</Badge>}
            </div>
          </div>
          <aside className="rounded-lg border border-ink/10 bg-paper/70 p-4">
            <Info label="Сфера" value={reform.sphere} />
            <Info label="Век" value={`${reform.century} век`} />
            <Info
              label="Реформатор"
              value={reformer?.name ?? "не указан"}
              to={reformer ? `/reformers/${reformer.id}` : undefined}
            />
            <Info
              label="Период"
              value={period?.title ?? "не указан"}
              to={period ? `/periods/${period.id}` : undefined}
            />
          </aside>
        </div>
      </section>

      {reform.context && (
        <section className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">исторический контекст</p>
            <h2 className="mt-2 text-3xl font-black">Почему реформа стала необходимой</h2>
          </div>
          <div className="panel p-5">
            <p className="text-lg leading-8 text-ink/75">{reform.context}</p>
          </div>
        </section>
      )}

      <section>
        <p className="eyebrow">схема</p>
        <h2 className="mt-2 mb-5 text-3xl font-black">Причины → меры → последствия</h2>
        <CauseEffectBlock
          causes={reform.causes}
          measures={reform.measures}
          consequences={reform.consequences}
        />
      </section>

      <section>
        <p className="eyebrow">сравнение</p>
        <h2 className="mt-2 mb-5 text-3xl font-black">До реформы / после реформы</h2>
        <BeforeAfterBlock before={reform.before} after={reform.after} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <ImpactList title="Кто выиграл" items={reform.beneficiaries ?? []} color="#28635c" />
        <ImpactList title="Кого затронуло" items={reform.affectedGroups ?? []} color="#b75d2a" />
      </section>

      <EvaluationBlock reform={reform} />

      <section className="grid gap-5 lg:grid-cols-2">
        <InfoArticleBlock
          eyebrow="вклад в историю"
          title="Долгосрочное значение"
          text={reform.longTermImpact}
        />
        <InfoArticleBlock
          eyebrow="оценка"
          title="Как оценивают историки"
          text={reform.historiography}
        />
      </section>

      {relatedTerms.length > 0 && (
        <section className="panel p-5">
          <p className="eyebrow">понятия</p>
          <h2 className="mt-1 text-2xl font-black">Термины для понимания реформы</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {relatedTerms.map((term) => (
              <Link
                key={term.id}
                to="/glossary"
                className="rounded-lg border border-ink/10 bg-white p-4 hover:border-copper/50"
              >
                <h3 className="text-lg font-black">{term.term}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{term.definition}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <SourceBlock sources={sources} />

      <FactList title="Интересные факты о реформе" facts={reform.interestingFacts} />

      {related.length > 0 && (
        <section>
          <h2 className="mb-5 text-3xl font-black">Связанные реформы</h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {related.map((item) => (
              <ReformCard
                key={item.id}
                reform={item}
                reformer={getReformer(item.reformerId)}
                period={getPeriod(item.periodId)}
                compact
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ImpactList({ title, items, color }: { title: string; items: string[]; color: string }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="panel p-5">
      <h2 className="text-xl font-black" style={{ color }}>
        {title}
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} subtle>
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function Info({ label, value, to }: { label: string; value: string; to?: string }) {
  const content = to ? (
    <Link to={to} className="font-semibold text-ink hover:text-copper">
      {value}
    </Link>
  ) : (
    <span className="font-semibold text-ink">{value}</span>
  );

  return (
    <div className="border-b border-ink/10 py-3 first:pt-0 last:border-b-0 last:pb-0">
      <div className="text-xs font-bold uppercase tracking-wide text-ink/50">{label}</div>
      <div className="mt-1 text-sm leading-6">{content}</div>
    </div>
  );
}
