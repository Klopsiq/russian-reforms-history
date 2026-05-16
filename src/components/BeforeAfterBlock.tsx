type BeforeAfterBlockProps = {
  before?: string;
  after?: string;
};

export default function BeforeAfterBlock({ before, after }: BeforeAfterBlockProps) {
  if (!before && !after) {
    return null;
  }

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
      <Panel title="До реформы" value={before ?? "Описание не добавлено"} />
      <div className="grid place-items-center text-ink/30">
        <span className="hidden h-px w-12 bg-current md:block" />
        <span className="h-8 w-px bg-current md:hidden" />
      </div>
      <Panel title="После реформы" value={after ?? "Описание не добавлено"} />
    </div>
  );
}

function Panel({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5">
      <h3 className="text-sm font-black uppercase tracking-wide text-ink/60">{title}</h3>
      <p className="mt-3 text-base leading-7 text-ink/75">{value}</p>
    </div>
  );
}
