type EmptyStateProps = {
  title: string;
  description: string;
};

export default function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="panel p-8 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-copper/10 text-2xl font-black text-copper">
        !
      </div>
      <h2 className="mt-4 text-xl font-black">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl leading-7 text-ink/70">{description}</p>
    </div>
  );
}
