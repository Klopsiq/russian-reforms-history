import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  color?: string;
  subtle?: boolean;
};

export default function Badge({ children, color = "#172033", subtle = false }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-md px-3 py-1 text-xs font-bold",
        subtle ? "border border-ink/10 bg-white text-ink/75" : "text-white"
      ].join(" ")}
      style={subtle ? undefined : { backgroundColor: color }}
    >
      {children}
    </span>
  );
}
