import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import FilterPanel from "../components/FilterPanel";
import PageHeader from "../components/PageHeader";
import ReformCard from "../components/ReformCard";
import { getPeriod, getReformer, periods, reformers, reforms } from "../data/catalog";
import { emptyFilters, filterReforms } from "../utils/reformFilters";
import type { ReformSphere } from "../types/reform";

export default function ReformsPage() {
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
        eyebrow="каталог"
        title="Реформы России"
        description="Фильтруйте реформы по эпохе, реформатору, сфере и веку. Поиск работает по названию реформы и имени реформатора."
      />

      <FilterPanel
        filters={filters}
        onChange={setFilters}
        periods={periods}
        reformers={reformers}
        spheres={spheres}
        centuries={centuries}
      />

      <div className="text-sm font-semibold text-ink/60">Найдено: {filtered.length}</div>

      {filtered.length > 0 ? (
        <section className="grid gap-5 xl:grid-cols-2">
          {filtered.map((reform) => (
            <ReformCard
              key={reform.id}
              reform={reform}
              reformer={getReformer(reform.reformerId)}
              period={getPeriod(reform.periodId)}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          title="Ничего не найдено"
          description="Попробуйте убрать часть фильтров или изменить поисковый запрос."
        />
      )}
    </div>
  );
}
