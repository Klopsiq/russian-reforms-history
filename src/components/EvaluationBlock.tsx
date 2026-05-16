import type { Reform } from "../types/reform";

type EvaluationBlockProps = {
  reform: Reform;
};

export default function EvaluationBlock({ reform }: EvaluationBlockProps) {
  if (!reform.evaluations) {
    return null;
  }

  return (
    <section className="panel p-5">
      <p className="eyebrow">оценки</p>
      <h2 className="mt-1 text-2xl font-black">Почему историки спорят</h2>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <EvaluationCard title="Традиционная оценка" text={reform.evaluations.traditional} tone="#28635c" />
        <EvaluationCard title="Критический взгляд" text={reform.evaluations.critical} tone="#b75d2a" />
        <EvaluationCard title="Главный вопрос" text={reform.evaluations.debateQuestion} tone="#3f4f91" />
      </div>
    </section>
  );
}

function EvaluationCard({ title, text, tone }: { title: string; text: string; tone: string }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-4">
      <div className="h-1.5 w-16 rounded-full" style={{ backgroundColor: tone }} />
      <h3 className="mt-4 text-lg font-black">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/75">{text}</p>
    </article>
  );
}
