type CauseEffectBlockProps = {
  causes: string[];
  measures: string[];
  consequences: string[];
};

const columns = [
  { key: "causes", title: "Причины", tone: "border-copper/30 bg-copper/10" },
  { key: "measures", title: "Меры", tone: "border-imperial/30 bg-imperial/10" },
  { key: "consequences", title: "Последствия", tone: "border-pine/30 bg-pine/10" }
] as const;

export default function CauseEffectBlock({
  causes,
  measures,
  consequences
}: CauseEffectBlockProps) {
  const values = { causes, measures, consequences };

  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {columns.map((column, index) => (
        <div key={column.key} className="relative">
          <div className={`h-full rounded-lg border bg-white p-4 ${column.tone}`}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink/70">
              {column.title}
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-ink/75">
              {values[column.key].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {index < columns.length - 1 && (
            <span className="mx-auto my-2 block h-7 w-px bg-ink/20 lg:absolute lg:-right-3 lg:top-1/2 lg:my-0 lg:h-px lg:w-6" />
          )}
        </div>
      ))}
    </div>
  );
}
