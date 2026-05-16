import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function Layout() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container-page py-8 md:py-12">
        <Outlet />
      </main>
      <footer className="border-t border-ink/10 py-6">
        <div className="container-page text-sm text-ink/60">
          Данные хранятся в JSON. Интерфейс работает без backend.
        </div>
      </footer>
    </div>
  );
}
