// src/pages/Kpi3Page.tsx
import { useEffect, useState } from "react";

const API_BASE = "https://inteligencianegocios-backend.onrender.com/api";

/* ===========================
   Tipos para resumen histórico
   =========================== */

type RotacionCount = {
  rotacion_code: number; // 0,1,2
  rotacion_label: string; // "Baja","Media","Alta"
  conteo: number;
};

type PlatoRotacion = {
  id_plato: number;
  nombre: string;
  cantidad_mes: number;
  demanda_semanal_esperada: number;
};

type ResumenKpi3 = {
  mes_analizado: string; // "2024-12"
  conteo_rotacion: RotacionCount[];
  platos_por_clase: {
    alta: PlatoRotacion[];
    media: PlatoRotacion[];
    baja: PlatoRotacion[];
  };
};

/* ===========================
   Tipos para proyección N días
   =========================== */

type PlatoProyeccion = {
  id_plato: number;
  nombre: string;
  categoria: string;
  cantidad_mes_real: number;
  rotacion_historica: string; // Baja / Media / Alta
  rotacion_modelo: string; // Baja / Media / Alta
  demanda_historica_n_dias: number;
  demanda_modelo_n_dias: number;
  alerta: string;
};

type ProyeccionKpi3 = {
  horizonte_dias: number;
  mes_base: string;
  platos: PlatoProyeccion[];
};

export function Kpi3Page() {
  // Resumen histórico
  const [resumen, setResumen] = useState<ResumenKpi3 | null>(null);
  const [loadingResumen, setLoadingResumen] = useState(false);
  const [errorResumen, setErrorResumen] = useState<string | null>(null);

  // Proyección N días
  const [proyeccion, setProyeccion] = useState<ProyeccionKpi3 | null>(null);
  const [loadingProy, setLoadingProy] = useState(false);
  const [errorProy, setErrorProy] = useState<string | null>(null);

  const [horizonteDias, setHorizonteDias] = useState<number>(7);
  const [limitPlatos, setLimitPlatos] = useState<number>(10);

  /* ===========================
     1) Fetch resumen histórico
     =========================== */
  useEffect(() => {
    const fetchResumen = async () => {
      try {
        setLoadingResumen(true);
        setErrorResumen(null);
        const res = await fetch(`${API_BASE}/kpi3/resumen`);
        if (!res.ok) throw new Error("No se pudo obtener el resumen de rotación.");
        const json = (await res.json()) as ResumenKpi3;
        setResumen(json);
      } catch (err: any) {
        setErrorResumen(err.message || "Error al cargar el KPI 3.");
      } finally {
        setLoadingResumen(false);
      }
    };

    fetchResumen();
  }, []);

  /* ===========================
     2) Fetch proyección N días
     =========================== */
  useEffect(() => {
    const fetchProyeccion = async () => {
      try {
        setLoadingProy(true);
        setErrorProy(null);
        const res = await fetch(
          `${API_BASE}/kpi3/proyeccion?horizonte_dias=${horizonteDias}&limit=${limitPlatos}`
        );
        if (!res.ok)
          throw new Error("No se pudo obtener la proyección de rotación.");
        const json = (await res.json()) as ProyeccionKpi3;
        setProyeccion(json);
      } catch (err: any) {
        setErrorProy(err.message || "Error al cargar la proyección.");
      } finally {
        setLoadingProy(false);
      }
    };

    fetchProyeccion();
  }, [horizonteDias, limitPlatos]);

  // Helpers para obtener conteo de alta/media/baja
  const countAlta =
    resumen?.conteo_rotacion.find((c) => c.rotacion_code === 2)?.conteo || 0;
  const countMedia =
    resumen?.conteo_rotacion.find((c) => c.rotacion_code === 1)?.conteo || 0;
  const countBaja =
    resumen?.conteo_rotacion.find((c) => c.rotacion_code === 0)?.conteo || 0;

  const formatPorcionesSemana = (v: number) =>
    `${v.toFixed(1).replace(".0", "")} porciones/semana`;

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold">
          KPI 3 – Rotación de platos
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl">
          Aquí identificamos qué platos se mueven con rotación alta, media o
          baja usando tu tabla de rotación de insumos. Además, estimamos la
          demanda semanal esperada a partir del promedio de los últimos meses
          para ayudarte a planificar compras y stock.
        </p>
        {resumen && (
          <p className="text-xs text-slate-400">
            Mes analizado:{" "}
            <span className="font-semibold">{resumen.mes_analizado}</span>
          </p>
        )}
      </header>

      {/* Mensajes de estado del resumen */}
      {loadingResumen && (
        <p className="text-sm text-slate-300">Cargando resumen de rotación…</p>
      )}
      {errorResumen && (
        <p className="text-sm text-red-400">{errorResumen}</p>
      )}

      {/* Tarjetas de conteo alta / media / baja */}
      {resumen && (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-slate-900/80 rounded-2xl p-4 shadow space-y-1">
            <p className="text-xs text-slate-400">Platos con rotación alta</p>
            <p className="text-3xl font-semibold text-emerald-400">{countAlta}</p>
            <p className="text-xs text-slate-400">
              Se venden muy rápido, requieren más stock y previsión.
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-2xl p-4 shadow space-y-1">
            <p className="text-xs text-slate-400">Platos con rotación media</p>
            <p className="text-3xl font-semibold text-blue-400">{countMedia}</p>
            <p className="text-xs text-slate-400">
              Platos estables, buenos candidatos para mantener en carta.
            </p>
          </div>

          <div className="bg-slate-900/80 rounded-2xl p-4 shadow space-y-1">
            <p className="text-xs text-slate-400">Platos con rotación baja</p>
            <p className="text-3xl font-semibold text-amber-400">{countBaja}</p>
            <p className="text-xs text-slate-400">
              Podrían requerir promoción, ajuste de receta o replanteo.
            </p>
          </div>
        </div>
      )}

      {/* Listas de alta / media / baja como ya tenías */}
      {resumen && (
        <div className="grid gap-4 md:grid-cols-3">
          {/* Rotación alta */}
          <div className="bg-slate-900/80 rounded-2xl p-4 shadow space-y-2">
            <h2 className="font-semibold text-lg">Rotación alta</h2>
            <p className="text-xs text-slate-400">
              Platos que más se venden en el mes analizado.
            </p>
            <div className="space-y-2 text-xs">
              {resumen.platos_por_clase.alta.length === 0 && (
                <p className="text-slate-500">
                  No se encontraron platos con rotación alta.
                </p>
              )}
              {resumen.platos_por_clase.alta.map((p) => (
                <div
                  key={p.id_plato}
                  className="border border-emerald-500/30 rounded-2xl px-3 py-2 bg-slate-900/70"
                >
                  <p className="font-semibold text-sm">{p.nombre}</p>
                  <p className="text-slate-300">
                    Vendidos en el mes:{" "}
                    <span className="font-semibold">
                      {p.cantidad_mes.toFixed(0)} porciones
                    </span>
                  </p>
                  <p className="text-slate-300">
                    Demanda semanal esperada:{" "}
                    <span className="font-semibold">
                      {formatPorcionesSemana(p.demanda_semanal_esperada)}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Rotación media */}
          <div className="bg-slate-900/80 rounded-2xl p-4 shadow space-y-2">
            <h2 className="font-semibold text-lg">Rotación media</h2>
            <p className="text-xs text-slate-400">
              Platos con movimiento estable.
            </p>
            <div className="space-y-2 text-xs">
              {resumen.platos_por_clase.media.length === 0 && (
                <p className="text-slate-500">
                  No se encontraron platos con rotación media.
                </p>
              )}
              {resumen.platos_por_clase.media.map((p) => (
                <div
                  key={p.id_plato}
                  className="border border-blue-500/30 rounded-2xl px-3 py-2 bg-slate-900/70"
                >
                  <p className="font-semibold text-sm">{p.nombre}</p>
                  <p className="text-slate-300">
                    Vendidos en el mes:{" "}
                    <span className="font-semibold">
                      {p.cantidad_mes.toFixed(0)} porciones
                    </span>
                  </p>
                  <p className="text-slate-300">
                    Demanda semanal esperada:{" "}
                    <span className="font-semibold">
                      {formatPorcionesSemana(p.demanda_semanal_esperada)}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Rotación baja */}
          <div className="bg-slate-900/80 rounded-2xl p-4 shadow space-y-2">
            <h2 className="font-semibold text-lg">Rotación baja</h2>
            <p className="text-xs text-slate-400">
              Platos que se mueven poco y podrían requerir acciones.
            </p>
            <div className="space-y-2 text-xs">
              {resumen.platos_por_clase.baja.length === 0 && (
                <p className="text-slate-500">
                  No se encontraron platos con rotación baja.
                </p>
              )}
              {resumen.platos_por_clase.baja.map((p) => (
                <div
                  key={p.id_plato}
                  className="border border-amber-500/40 rounded-2xl px-3 py-2 bg-slate-900/70"
                >
                  <p className="font-semibold text-sm">{p.nombre}</p>
                  <p className="text-slate-300">
                    Vendidos en el mes:{" "}
                    <span className="font-semibold">
                      {p.cantidad_mes.toFixed(0)} porciones
                    </span>
                  </p>
                  <p className="text-slate-300">
                    Demanda semanal esperada:{" "}
                    <span className="font-semibold">
                      {formatPorcionesSemana(p.demanda_semanal_esperada)}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================ */}
      {/* Sección nueva: Proyección N días */}
      {/* ============================ */}
      <div className="bg-slate-900/80 rounded-2xl p-4 md:p-5 shadow space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="font-semibold text-lg">
              Proyección de demanda (histórico + modelo)
            </h2>
            <p className="text-xs text-slate-400 max-w-xl">
              Aquí estimamos cuántas porciones se esperan vender en los
              próximos días para cada plato, combinando la rotación histórica
              con la clasificación del modelo de árbol entrenado.
            </p>
            {proyeccion && (
              <p className="text-xs text-slate-500 mt-1">
                Mes base para el histórico:{" "}
                <span className="font-semibold">{proyeccion.mes_base}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Horizonte:</span>
              <select
                className="rounded-xl bg-slate-950 border border-slate-700 px-2 py-1"
                value={horizonteDias}
                onChange={(e) => setHorizonteDias(Number(e.target.value))}
              >
                <option value={7}>7 días (1 semana)</option>
                <option value={14}>14 días (2 semanas)</option>
                <option value={30}>30 días (1 mes)</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400">Platos:</span>
              <select
                className="rounded-xl bg-slate-950 border border-slate-700 px-2 py-1"
                value={limitPlatos}
                onChange={(e) => setLimitPlatos(Number(e.target.value))}
              >
                <option value={5}>Top 5</option>
                <option value={10}>Top 10</option>
                <option value={20}>Top 20</option>
              </select>
            </div>
          </div>
        </div>

        {loadingProy && (
          <p className="text-xs text-slate-300">
            Calculando proyección de demanda…
          </p>
        )}
        {errorProy && <p className="text-xs text-red-400">{errorProy}</p>}

        {proyeccion && proyeccion.platos.length === 0 && !loadingProy && (
          <p className="text-xs text-slate-500">
            No se encontraron platos para la proyección.
          </p>
        )}

        {proyeccion && proyeccion.platos.length > 0 && (
          <div className="space-y-2 text-xs">
            <div className="grid gap-2 md:grid-cols-2">
              {proyeccion.platos.map((p) => {
                const isAlta = p.rotacion_modelo === "Alta";
                const isBaja = p.rotacion_modelo === "Baja";

                const borderClass = isAlta
                  ? "border-emerald-500/40"
                  : isBaja
                  ? "border-amber-500/50"
                  : "border-slate-700";

                const badgeClass = isAlta
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-400/40"
                  : isBaja
                  ? "bg-amber-500/10 text-amber-300 border-amber-400/40"
                  : "bg-slate-500/10 text-slate-200 border-slate-400/40";

                return (
                  <div
                    key={p.id_plato}
                    className={`rounded-2xl px-3 py-2 border ${borderClass} bg-slate-950/70`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm">{p.nombre}</p>
                        <p className="text-slate-400">
                          Categoría:{" "}
                          <span className="font-semibold">{p.categoria}</span>
                        </p>
                      </div>
                      <span
                        className={
                          "text-[10px] px-2 py-0.5 rounded-full border " +
                          badgeClass
                        }
                      >
                        Modelo: {p.rotacion_modelo}
                      </span>
                    </div>

                    <div className="mt-1 space-y-0.5 text-slate-300">
                      <p>
                        Rotación histórica:{" "}
                        <span className="font-semibold">
                          {p.rotacion_historica}
                        </span>
                      </p>
                      <p>
                        Demanda histórica en {proyeccion.horizonte_dias} días:{" "}
                        <span className="font-semibold">
                          {p.demanda_historica_n_dias.toFixed(1).replace(".0", "")}{" "}
                          porciones
                        </span>
                      </p>
                      <p>
                        Demanda esperada (modelo) en{" "}
                        {proyeccion.horizonte_dias} días:{" "}
                        <span className="font-semibold">
                          {p.demanda_modelo_n_dias.toFixed(1).replace(".0", "")}{" "}
                          porciones
                        </span>
                      </p>
                    </div>

                    <p className="mt-1 text-[11px] text-slate-400">
                      {p.alerta}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-500">
              * Estas proyecciones combinan la rotación histórica de tu tabla
              <span className="font-semibold"> rotacion_insumos</span> con la
              clasificación de rotación del modelo de árbol. No son pronósticos
              exactos, sino una guía para ajustar compras y stock.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}