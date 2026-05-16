import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import ReformerCard from "../components/ReformerCard";
import { getPeriod, reformers, reforms } from "../data/catalog";

export default function ReformersPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return reformers.filter((reformer) => {
      const mainReforms = reforms.filter((reform) => reform.reformerId === reformer.id);
      return (
        !normalized ||
        reformer.name.toLowerCase().includes(normalized) ||
        mainReforms.some((reform) => reform.title.toLowerCase().includes(normalized))
      );
    });
  }, [query]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="люди и власть"
        title="Реформаторы"
        description="Карточки показывают годы жизни, исторический период, главные преобразования и роль реформатора в развитии страны."
      />

      <div className="panel p-4">
        <label>
          <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-ink/60">
            Поиск
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Имя реформатора или реформа"
            className="w-full rounded-md border border-ink/20 bg-white px-3 py-2 text-sm outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20"
          />
        </label>
      </div>

      {filtered.length > 0 ? (
        <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((reformer) => (
            <ReformerCard
              key={reformer.id}
              reformer={reformer}
              reforms={reforms.filter((reform) => reform.reformerId === reformer.id)}
              period={getPeriod(reformer.periodId)}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          title="Реформаторы не найдены"
          description="Попробуйте искать по фамилии, имени или названию реформы."
        />
      )}
    </div>
  );
}
