import type { Period } from "../types/period";
import type { ReformSphere } from "../types/reform";
import type { Reformer } from "../types/reformer";
import type { ReactNode } from "react";

export type ReformFilters = {
  query: string;
  periodId: string;
  reformerId: string;
  sphere: string;
  century: string;
};

type FilterPanelProps = {
  filters: ReformFilters;
  onChange: (filters: ReformFilters) => void;
  periods: Period[];
  reformers: Reformer[];
  spheres: ReformSphere[];
  centuries: string[];
};

export default function FilterPanel({
  filters,
  onChange,
  periods,
  reformers,
  spheres,
  centuries
}: FilterPanelProps) {
  const setFilter = (key: keyof ReformFilters, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <section className="panel p-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <label className="md:col-span-2 xl:col-span-1">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-ink/60">
            Поиск
          </span>
          <input
            value={filters.query}
            onChange={(event) => setFilter("query", event.target.value)}
            placeholder="Реформа или реформатор"
            className="w-full rounded-md border border-ink/20 bg-white px-3 py-2 text-sm outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20"
          />
        </label>

        <Select label="Период" value={filters.periodId} onChange={(value) => setFilter("periodId", value)}>
          <option value="">Все периоды</option>
          {periods.map((period) => (
            <option key={period.id} value={period.id}>
              {period.title}
            </option>
          ))}
        </Select>

        <Select
          label="Реформатор"
          value={filters.reformerId}
          onChange={(value) => setFilter("reformerId", value)}
        >
          <option value="">Все реформаторы</option>
          {reformers.map((reformer) => (
            <option key={reformer.id} value={reformer.id}>
              {reformer.name}
            </option>
          ))}
        </Select>

        <Select label="Сфера" value={filters.sphere} onChange={(value) => setFilter("sphere", value)}>
          <option value="">Все сферы</option>
          {spheres.map((sphere) => (
            <option key={sphere} value={sphere}>
              {sphere}
            </option>
          ))}
        </Select>

        <Select label="Век" value={filters.century} onChange={(value) => setFilter("century", value)}>
          <option value="">Все века</option>
          {centuries.map((century) => (
            <option key={century} value={century}>
              {century}
            </option>
          ))}
        </Select>
      </div>

      <button
        type="button"
        onClick={() =>
          onChange({ query: "", periodId: "", reformerId: "", sphere: "", century: "" })
        }
        className="mt-4 rounded-md border border-ink/20 px-3 py-2 text-sm font-semibold text-ink/70 transition hover:border-copper hover:text-copper"
      >
        Сбросить фильтры
      </button>
    </section>
  );
}

type SelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

function Select({ label, value, onChange, children }: SelectProps) {
  return (
    <label>
      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-ink/60">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-ink/20 bg-white px-3 py-2 text-sm outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20"
      >
        {children}
      </select>
    </label>
  );
}
