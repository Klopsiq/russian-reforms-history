import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Главная" },
  { to: "/timeline", label: "Шкала" },
  { to: "/reforms", label: "Реформы" },
  { to: "/reformers", label: "Реформаторы" },
  { to: "/periods", label: "Периоды" },
  { to: "/glossary", label: "Понятия" }
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="container-page flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-sm font-bold text-paper">
            РФ
          </span>
          <span>
            <span className="block text-base font-bold leading-tight text-ink">
              История реформ России
            </span>
            <span className="block text-xs text-ink/60">от древности до современности</span>
          </span>
        </NavLink>

        <nav className="flex gap-1 overflow-x-auto pb-1 md:pb-0">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                [
                  "whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold transition",
                  isActive
                    ? "bg-ink text-paper"
                    : "text-ink/70 hover:bg-white hover:text-ink"
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
