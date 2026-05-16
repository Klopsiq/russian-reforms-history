import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import FilterPanel from "../components/FilterPanel";
import PageHeader from "../components/PageHeader";
import SphereLegend from "../components/SphereLegend";
import Timeline from "../components/Timeline";
import { periods, reformers, reforms } from "../data/catalog";
import type { ReformSphere } from "../types/reform";
import { emptyFilters, filterReforms } from "../utils/reformFilters";

export default function TimelinePage() {
  const [filters, setFilters] = useState(emptyFilters);
  const spheres = useMemo(
    () => Array.from(new Set(reforms.map((reform) => reform.sphere))) as ReformSphere[],
    []
  );
  const centuries = useMemo(
    () => Array.from(new Set(reforms.map((reform) => reform.century))).sort(),
    []
  );
  const filtered = filterReforms(reforms, reformers, filters);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="хронология"
        title="Временная шкала реформ"
        description="Реформы расположены по времени и сгруппированы по историческим периодам. Внутри каждой точки видно: проблема → решение → итог."
      />

      <section className="panel p-4">
        <p className="mb-3 text-sm font-black uppercase tracking-wide text-ink/60">
          Легенда сфер
        </p>
        <SphereLegend spheres={spheres} />
      </section>

      <FilterPanel
        filters={filters}
        onChange={setFilters}
        periods={periods}
        reformers={reformers}
        spheres={spheres}
        centuries={centuries}
      />

      {filtered.length > 0 ? (
        <Timeline reforms={filtered} reformers={reformers} periods={periods} />
      ) : (
        <EmptyState
          title="Шкала пуста"
          description="Для выбранных фильтров нет реформ. Измените сферу, век или поисковый запрос."
        />
      )}
    </div>
  );
}
