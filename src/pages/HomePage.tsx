import { Link } from "react-router-dom";
import Badge from "../components/Badge";
import CauseEffectBlock from "../components/CauseEffectBlock";
import PageHeader from "../components/PageHeader";
import ReformCard from "../components/ReformCard";
import SphereLegend from "../components/SphereLegend";
import Timeline from "../components/Timeline";
import {
  getPeriod,
  getReformer,
  glossaryTerms,
  periods,
  reformSources,
  reformers,
  reforms
} from "../data/catalog";

const studySteps = [
  {
    title: "1. Эпоха",
    text: "Сначала определить исторический период и проблему, которую власть пыталась решить.",
    to: "/periods"
  },
  {
    title: "2. Реформа",
    text: "Затем разобрать причины, меры и последствия конкретного преобразования.",
    to: "/reforms"
  },
  {
    title: "3. Реформатор",
    text: "В конце связать реформу с ролью человека или группы, которые ее проводили.",
    to: "/reformers"
  }
];

export default function HomePage() {
  const featured = reforms.find((reform) => reform.id === "emancipation") ?? reforms[0];
  const keyReforms = ["peter-reforms", "emancipation", "perestroika"]
    .map((id) => reforms.find((reform) => reform.id === id))
    .filter(Boolean)
    .map((reform) => reform!);

  return (
    <div className="space-y-12">
      <section className="grid gap-6 lg:grid-cols-[1fr_25rem] lg:items-stretch">
        <div className="relative overflow-hidden rounded-lg bg-ink p-6 text-paper shadow-soft md:p-8">
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-copper/25 to-transparent" />
          <div className="relative">
            <p className="eyebrow text-copper">проект по истории</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              История реформ России как карта причин и последствий
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-paper/80 md:text-lg">
              Сайт помогает быстро объяснить реформы: в какой эпохе они появились, какие
              проблемы решали, кто их проводил и как изменилось общество.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/timeline"
                className="rounded-md bg-copper px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-ink"
              >
                Смотреть шкалу
              </Link>
              <Link
                to="/reforms"
                className="rounded-md border border-paper/20 px-5 py-3 text-sm font-black text-paper hover:bg-white hover:text-ink"
              >
                Изучать реформы
              </Link>
            </div>
          </div>

          <div className="relative mt-10 grid gap-3 sm:grid-cols-3">
            <Metric value={reforms.length.toString()} label="реформ" />
            <Metric value={reformers.length.toString()} label="реформаторов" />
            <Metric value={reformSources.length.toString()} label="источников" />
          </div>
        </div>

        <aside className="panel p-5">
          <p className="eyebrow">как читать сайт</p>
          <div className="mt-4 space-y-3">
            {studySteps.map((step) => (
              <Link
                key={step.title}
                to={step.to}
                className="block rounded-lg border border-ink/10 bg-white p-4 hover:border-copper/50"
              >
                <h2 className="text-lg font-black">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/70">{step.text}</p>
              </Link>
            ))}
            <Link
              to="/glossary"
              className="block rounded-lg border border-ink/10 bg-white p-4 hover:border-copper/50"
            >
              <h2 className="text-lg font-black">4. Понятия</h2>
              <p className="mt-2 text-sm leading-6 text-ink/70">
                Разобрать термины: модернизация, земство, НЭП, гласность и приватизация.
              </p>
            </Link>
          </div>
          <div className="mt-5 border-t border-ink/10 pt-5">
            <p className="mb-3 text-sm font-black uppercase tracking-wide text-ink/60">
              Цвета сфер
            </p>
            <SphereLegend />
          </div>
        </aside>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <FeatureCard
          title="Документы эпохи"
          text="У реформ появились источники: манифесты, законы, судебники и декреты, которые помогают опираться на исторический материал."
          to="/reforms/emancipation"
        />
        <FeatureCard
          title="Оценки историков"
          text="В деталях реформ теперь есть традиционная оценка, критический взгляд и главный спорный вопрос."
          to="/reforms/peter-reforms"
        />
        <FeatureCard
          title="Глоссарий"
          text={`Добавлено ${glossaryTerms.length} понятий, которые связывают термины с конкретными реформами.`}
          to="/glossary"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <PageHeader
          eyebrow="главная учебная схема"
          title="Любая реформа объясняется через цепочку"
          description="На защите удобно показывать не просто список дат, а историческую логику: проблема заставляет власть принять меры, а меры дают последствия."
        />
        <div className="panel p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-black">{featured.title}</h2>
            <Badge color="#8b2f58">{featured.sphere}</Badge>
          </div>
          <CauseEffectBlock
            causes={featured.causes}
            measures={featured.measures}
            consequences={featured.consequences}
          />
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <PageHeader
            eyebrow="ключевые примеры"
            title="Три реформы для быстрого рассказа"
            description="Эти примеры показывают разные типы реформ: модернизация государства, социальное освобождение и попытка перестройки системы."
          />
          <Link to="/reforms" className="font-semibold text-copper hover:text-ink">
            Все реформы
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {keyReforms.map((reform) => (
            <ReformCard
              key={reform.id}
              reform={reform}
              reformer={getReformer(reform.reformerId)}
              period={getPeriod(reform.periodId)}
              compact
            />
          ))}
        </div>
      </section>

      <section className="panel p-5">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <PageHeader
            eyebrow="наглядная хронология"
            title="Мини-шкала по эпохам"
            description="Шкала показывает, как менялась цель реформ: от укрепления власти к модернизации, правовым изменениям и рыночному переходу."
          />
          <Link to="/timeline" className="font-semibold text-copper hover:text-ink">
            Полная шкала
          </Link>
        </div>
        <Timeline reforms={reforms.slice(0, 6)} reformers={reformers} periods={periods} />
      </section>
    </div>
  );
}

function FeatureCard({ title, text, to }: { title: string; text: string; to: string }) {
  return (
    <Link to={to} className="panel block p-5 hover:border-copper/50">
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-ink/75">{text}</p>
      <span className="mt-4 inline-flex text-sm font-bold text-copper">Открыть</span>
    </Link>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-paper/20 bg-white/10 p-4">
      <div className="text-3xl font-black">{value}</div>
      <div className="mt-1 text-sm text-paper/70">{label}</div>
    </div>
  );
}
