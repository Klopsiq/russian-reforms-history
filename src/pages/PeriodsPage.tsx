import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { periods, reformsByPeriod } from "../data/catalog";

export default function PeriodsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="контекст"
        title="Исторические периоды"
        description="Периоды помогают видеть реформы не отдельно, а внутри политической и социальной ситуации своего времени."
      />

      <section className="grid gap-5 lg:grid-cols-2">
        {periods.map((period) => {
          const count = reformsByPeriod(period.id).length;
          return (
            <Link key={period.id} to={`/periods/${period.id}`} className="panel overflow-hidden hover:border-copper/40">
              <div className="h-3" style={{ backgroundColor: period.accent }} />
              <div className="p-5">
                <p className="text-sm font-bold text-ink/60">{period.years}</p>
                <h2 className="mt-1 text-2xl font-black">{period.title}</h2>
                <p className="mt-3 leading-7 text-ink/70">{period.summary}</p>
                <p className="mt-4 text-sm font-semibold text-copper">Реформ в каталоге: {count}</p>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
