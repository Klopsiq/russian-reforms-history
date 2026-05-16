import { Link } from "react-router-dom";
import Badge from "../components/Badge";
import PageHeader from "../components/PageHeader";
import { glossaryTerms, getReform } from "../data/catalog";

export default function GlossaryPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="понятия"
        title="Глоссарий исторических терминов"
        description="Короткие объяснения ключевых понятий помогают читать реформы глубже: не как отдельные даты, а как исторические процессы."
      />

      <section className="grid gap-5 lg:grid-cols-2">
        {glossaryTerms.map((term) => (
          <article key={term.id} className="panel p-5">
            <h2 className="text-2xl font-black">{term.term}</h2>
            <p className="mt-3 text-base leading-7 text-ink/75">{term.definition}</p>
            <div className="mt-4 rounded-lg border border-ink/10 bg-white p-4">
              <h3 className="text-sm font-black uppercase tracking-wide text-ink/60">
                В контексте реформ
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">{term.context}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {term.relatedReformIds.map((reformId) => {
                const reform = getReform(reformId);
                return reform ? (
                  <Link key={reformId} to={`/reforms/${reformId}`}>
                    <Badge subtle>{reform.title}</Badge>
                  </Link>
                ) : null;
              })}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
