// src/components/Sidebar.tsx
import { NavLink } from "react-router-dom";

const baseItemClass =
  "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors";

function navItemClass(isActive: boolean) {
  return [
    baseItemClass,
    isActive
      ? "bg-slate-800 text-slate-50 shadow-sm"
      : "text-slate-300 hover:bg-slate-800/80 hover:text-white",
  ].join(" ");
}

export function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-slate-950 border-r border-slate-800/80 px-4 py-5 gap-6">
      {/* Logo / título */}
      <div className="flex items-center gap-2 px-2">
        <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-blue-500 via-fuchsia-500 to-emerald-400 flex items-center justify-center text-xs font-bold shadow-lg">
          T
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-50 leading-tight">
            Talita
          </p>
          <p className="text-[11px] text-slate-400 leading-tight">
            Inteligencia de Negocios
          </p>
        </div>
      </div>

      {/* Búsqueda (decorativa por ahora) */}
      <div className="px-2">
        <div className="flex items-center gap-2 bg-slate-900/70 border border-slate-700/70 rounded-xl px-3 py-2 text-xs text-slate-400">
          <span className="text-slate-500">🔍</span>
          <span>Buscar en el panel…</span>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="flex-1 flex flex-col gap-4 text-sm">
        <div className="px-2">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mb-2">
            Panel
          </p>
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => navItemClass(isActive)}
              >
                <span>📊</span>
                <span>Resumen general</span>
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="px-2">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500 mb-2">
            KPIs
          </p>
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/kpi1"
                className={({ isActive }) => navItemClass(isActive)}
              >
                <span>🍽️</span>
                <span>KPI 1 · Margen por plato</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/kpi2"
                className={({ isActive }) => navItemClass(isActive)}
              >
                <span>🧾</span>
                <span>KPI 2 · Ticket promedio</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/kpi3"
                className={({ isActive }) => navItemClass(isActive)}
              >
                <span>🔁</span>
                <span>KPI 3 · Rotación de platos</span>
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Footer de la sidebar */}
        <div className="mt-auto px-2">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-700/60 px-3 py-3 text-[11px] text-slate-400 space-y-1">
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Proyecto
            </p>
            <p>Talita · Restaurante familiar en Santa Bárbara de Carhuacayán.</p>
            <p className="text-[10px] text-slate-500">
              Dashboard académico – Inteligencia de Negocios.
            </p>
          </div>
        </div>
      </nav>
    </aside>
  );
}