// src/App.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Home } from "./pages/Home";
import { Kpi1Page } from "./pages/Kpi1Page";
import { Kpi2Page } from "./pages/Kpi2Page";
import { Kpi3Page } from "./pages/Kpi3Page";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Barra lateral */}
      <Sidebar />

      {/* Columna principal */}
      <div className="flex-1 flex flex-col">
        {/* Header superior del panel */}
        <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Panel Talita
            </p>
            <p className="text-sm md:text-base text-slate-100">
              Inteligencia de Negocios para el restaurante Talita
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 text-[11px] px-3 py-1">
              Proyecto académico · 2025
            </span>
          </div>
        </header>

        {/* Contenido de las páginas */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 md:py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kpi1" element={<Kpi1Page />} />
            <Route path="/kpi2" element={<Kpi2Page />} />
            <Route path="/kpi3" element={<Kpi3Page />} />
            {/* Cualquier otra ruta redirige al home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;