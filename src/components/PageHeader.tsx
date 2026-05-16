import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export default function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 max-w-4xl text-4xl font-black leading-tight md:text-5xl">{title}</h1>
        {description && (
          <p className="mt-3 max-w-3xl leading-7 text-ink/70">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </section>
  );
}
