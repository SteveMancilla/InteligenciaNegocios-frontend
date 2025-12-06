// src/pages/Kpi2Page.tsx
import { useEffect, useState } from "react";

const API_BASE = "https://inteligencianegocios-backend.onrender.com/api";

type TopPlatoLocal = {
  nombre_plato: string;
  consumos: number;
  monto_total: number;
  ticket_promedio: number;
};

type ResumenKPI2 = {
  ticket_prom_ultimo_mes: number;
  ticket_prom_ultima_semana: number;
  ticket_prom_ultimo_dia: number;
  prediccion_1d: number;
  prediccion_3d: number;
  prediccion_7d: number;
  top_platos_local: TopPlatoLocal[];
};

type ClienteKPI2 = {
  id_cliente: number;
  nombre: string;
  num_tickets: number;
  total_gastado: number;
  ticket_promedio: number;
};

type PlatoCliente = {
  id_plato: number;
  nombre: string;
  total_porciones: number;
  monto: number;
};

type DetalleClienteKPI2 = {
  cliente: ClienteKPI2;
  ticket_esperado_proxima_semana: number; // referencia simple
  top_platos: PlatoCliente[];
};

type ForecastClienteKPI2 = {
  id_cliente: number;
  horizonte_dias: number;
  ticket_predicho: number;
};

export function Kpi2Page() {
  const [resumen, setResumen] = useState<ResumenKPI2 | null>(null);
  const [clientes, setClientes] = useState<ClienteKPI2[]>([]);
  const [limitClientes, setLimitClientes] = useState<number>(10);
  const [selectedClienteId, setSelectedClienteId] = useState<number | null>(
    null
  );
  const [detalleCliente, setDetalleCliente] =
    useState<DetalleClienteKPI2 | null>(null);

  const [horizonteDias, setHorizonteDias] = useState<number>(7);
  const [forecast, setForecast] = useState<ForecastClienteKPI2 | null>(null);

  const [loadingResumen, setLoadingResumen] = useState(false);
  const [loadingClientes, setLoadingClientes] = useState(false);
  const [loadingDetalle, setLoadingDetalle] = useState(false);
  const [loadingForecast, setLoadingForecast] = useState(false);

  const [errorResumen, setErrorResumen] = useState<string | null>(null);
  const [errorClientes, setErrorClientes] = useState<string | null>(null);
  const [errorDetalle, setErrorDetalle] = useState<string | null>(null);
  const [errorForecast, setErrorForecast] = useState<string | null>(null);

  // Resetear forecast al cambiar de cliente
  useEffect(() => {
    setForecast(null);
    setErrorForecast(null);
  }, [selectedClienteId]);

  // -----------------------------------------------------------
  // 1) Resumen general KPI2
  // -----------------------------------------------------------
  useEffect(() => {
    const fetchResumen = async () => {
      try {
        setLoadingResumen(true);
        setErrorResumen(null);
        const res = await fetch(`${API_BASE}/kpi2/resumen`);
        if (!res.ok) throw new Error("No se pudo obtener el resumen del KPI 2.");
        const json = await res.json();
        setResumen(json);
      } catch (err: any) {
        setErrorResumen(err.message);
      } finally {
        setLoadingResumen(false);
      }
    };

    fetchResumen();
  }, []);

  // -----------------------------------------------------------
  // 2) Lista de clientes (ordenados por ticket promedio)
  // -----------------------------------------------------------
  useEffect(() => {
    const fetchClientes = async () => {
      try {
        setLoadingClientes(true);
        setErrorClientes(null);
        const res = await fetch(
          `${API_BASE}/kpi2/clientes?limit=${limitClientes}`
        );
        if (!res.ok) throw new Error("No se pudo obtener la lista de clientes.");
        const json = await res.json();
        setClientes(json.clientes || []);
        if (!selectedClienteId && json.clientes && json.clientes.length > 0) {
          setSelectedClienteId(json.clientes[0].id_cliente);
        }
      } catch (err: any) {
        setErrorClientes(err.message);
      } finally {
        setLoadingClientes(false);
      }
    };

    fetchClientes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limitClientes]);

  // -----------------------------------------------------------
  // 3) Detalle de cliente seleccionado (histórico + top platos)
  // -----------------------------------------------------------
  useEffect(() => {
    const fetchDetalle = async () => {
      if (selectedClienteId == null) return;
      try {
        setLoadingDetalle(true);
        setErrorDetalle(null);
        const res = await fetch(
          `${API_BASE}/kpi2/cliente/${selectedClienteId}/detalle`
        );
        if (!res.ok)
          throw new Error("No se pudo obtener el detalle del cliente.");
        const json = await res.json();
        setDetalleCliente(json);
      } catch (err: any) {
        setErrorDetalle(err.message);
      } finally {
        setLoadingDetalle(false);
      }
    };

    fetchDetalle();
  }, [selectedClienteId]);

  // -----------------------------------------------------------
  // 4) Forecast del modelo para un horizonte en días
  // -----------------------------------------------------------
  const handleForecast = async () => {
    if (selectedClienteId == null) return;
    try {
      setLoadingForecast(true);
      setErrorForecast(null);
      const res = await fetch(
        `${API_BASE}/kpi2/cliente/${selectedClienteId}/forecast?dias=${horizonteDias}`
      );
      if (!res.ok)
        throw new Error("No se pudo obtener la predicción del modelo.");
      const json = await res.json();
      setForecast(json);
    } catch (err: any) {
      setErrorForecast(err.message);
      setForecast(null);
    } finally {
      setLoadingForecast(false);
    }
  };

  return (
    <section className="space-y-6">
      {/* Encabezado */}
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold">
          KPI 2 – Ticket promedio diario (clientes en local)
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl">
          Aquí analizamos cuánto gastan los clientes en modalidad local.
          Mostramos el ticket promedio real (último mes, última semana y último
          día), una estimación agregada para los próximos días y una vista por
          cliente para ver quiénes tienen los tickets más altos, su historial y
          sus platos preferidos. Además, puedes simular el ticket esperado de un
          cliente en el horizonte de días que elijas usando el modelo
          entrenado.
        </p>
      </header>

      {/* Resumen general */}
      {loadingResumen && (
        <p className="text-sm text-slate-300">Cargando resumen del KPI 2…</p>
      )}
      {errorResumen && (
        <p className="text-sm text-red-400">{errorResumen}</p>
      )}

      {resumen && (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="bg-slate-900/70 rounded-2xl p-4 shadow">
              <p className="text-xs text-slate-400">
                Ticket promedio – Último mes
              </p>
              <p className="text-2xl font-semibold text-emerald-400">
                S/ {resumen.ticket_prom_ultimo_mes.toFixed(2)}
              </p>
            </div>

            <div className="bg-slate-900/70 rounded-2xl p-4 shadow">
              <p className="text-xs text-slate-400">
                Ticket promedio – Última semana
              </p>
              <p className="text-2xl font-semibold text-emerald-400">
                S/ {resumen.ticket_prom_ultima_semana.toFixed(2)}
              </p>
            </div>

            <div className="bg-slate-900/70 rounded-2xl p-4 shadow">
              <p className="text-xs text-slate-400">
                Ticket promedio – Último día
              </p>
              <p className="text-2xl font-semibold text-emerald-400">
                S/ {resumen.ticket_prom_ultimo_dia.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Predicciones agregadas */}
          <div className="bg-slate-900/80 rounded-2xl p-4 md:p-5 shadow space-y-3">
            <h2 className="font-semibold text-lg">
              Predicción del ticket promedio (modelo agregado)
            </h2>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs text-slate-400">Mañana</p>
                <p className="text-2xl font-semibold">
                  S/ {resumen.prediccion_1d.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">En 3 días</p>
                <p className="text-2xl font-semibold">
                  S/ {resumen.prediccion_3d.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">En 7 días</p>
                <p className="text-2xl font-semibold">
                  S/ {resumen.prediccion_7d.toFixed(2)}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              * Estas estimaciones se basan en el comportamiento histórico
              reciente y el modelo de árbol entrenado. No son pronósticos
              financieros oficiales, sino una guía para la gestión comercial.
            </p>
          </div>

          {/* Platos donde más gastan */}
          <div className="bg-slate-900/80 rounded-2xl p-4 md:p-5 shadow space-y-3">
            <h2 className="font-semibold text-lg">
              Platos donde más gastan los clientes (local)
            </h2>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              {resumen.top_platos_local.map((p) => (
                <div
                  key={p.nombre_plato}
                  className="border border-slate-700/70 bg-slate-900/60 rounded-2xl px-4 py-3"
                >
                  <p className="font-semibold">{p.nombre_plato}</p>
                  <p className="text-xs text-slate-300">
                    Consumos:{" "}
                    <span className="font-semibold">{p.consumos}</span>
                  </p>
                  <p className="text-xs text-slate-300">
                    Monto total:{" "}
                    <span className="font-semibold">
                      S/ {p.monto_total.toFixed(2)}
                    </span>
                  </p>
                  <p className="text-xs text-slate-300">
                    Ticket promedio:{" "}
                    <span className="font-semibold">
                      S/ {p.ticket_promedio.toFixed(2)}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ----------------------------------------------------- */}
      {/* Sección interactiva por cliente */}
      {/* ----------------------------------------------------- */}
      <div className="grid md:grid-cols-[1.6fr,2fr] gap-6">
        {/* Lista de clientes */}
        <div className="bg-slate-900/80 rounded-2xl p-4 md:p-5 shadow space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold text-lg">
              Clientes con mayor ticket promedio (local)
            </h2>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Mostrar:</span>
              <select
                className="rounded-xl bg-slate-900 border border-slate-700 px-2 py-1 text-xs"
                value={limitClientes}
                onChange={(e) => setLimitClientes(Number(e.target.value))}
              >
                <option value={10}>Top 10</option>
                <option value={20}>Top 20</option>
                <option value={50}>Top 50</option>
              </select>
            </div>
          </div>

          {loadingClientes && (
            <p className="text-xs text-slate-300">Cargando clientes…</p>
          )}
          {errorClientes && (
            <p className="text-xs text-red-400">{errorClientes}</p>
          )}

          <div className="space-y-2 text-sm max-h-[380px] overflow-y-auto pr-1">
            {clientes.length === 0 && !loadingClientes && (
              <p className="text-xs text-slate-500">
                No se encontraron clientes con tickets en modalidad local.
              </p>
            )}
            {clientes.map((cli) => {
              const isActive = cli.id_cliente === selectedClienteId;
              return (
                <button
                  key={cli.id_cliente}
                  type="button"
                  onClick={() => setSelectedClienteId(cli.id_cliente)}
                  className={`w-full text-left rounded-2xl px-3 py-2 border transition-colors ${
                    isActive
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-slate-700 bg-slate-900/60 hover:bg-slate-800/80"
                  }`}
                >
                  <p className="font-semibold text-sm">{cli.nombre}</p>
                  <p className="text-xs text-slate-300">
                    Ticket promedio:{" "}
                    <span className="font-semibold">
                      S/ {cli.ticket_promedio.toFixed(2)}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">
                    Tickets:{" "}
                    <span className="font-semibold">{cli.num_tickets}</span> ·
                    Total gastado:{" "}
                    <span className="font-semibold">
                      S/ {cli.total_gastado.toFixed(2)}
                    </span>
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalle del cliente */}
        <div className="bg-slate-900/80 rounded-2xl p-4 md:p-5 shadow space-y-4">
          <h2 className="font-semibold text-lg">Detalle del cliente</h2>

          {loadingDetalle && (
            <p className="text-xs text-slate-300">
              Cargando detalle del cliente…
            </p>
          )}
          {errorDetalle && (
            <p className="text-xs text-red-400">{errorDetalle}</p>
          )}

          {!detalleCliente && !loadingDetalle && (
            <p className="text-xs text-slate-500">
              Selecciona un cliente en el panel de la izquierda para ver su
              ticket promedio, su proyección simple y los platos en los que más
              gasta.
            </p>
          )}

          {detalleCliente && (
            <>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Cliente</p>
                  <p className="font-semibold">
                    {detalleCliente.cliente.nombre}
                  </p>
                  <p className="text-xs text-slate-400">
                    Tickets en local:{" "}
                    <span className="font-semibold">
                      {detalleCliente.cliente.num_tickets}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">
                    Ticket promedio histórico
                  </p>
                  <p className="text-2xl font-semibold text-emerald-400">
                    S/ {detalleCliente.cliente.ticket_promedio.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">
                    Ticket esperado próxima semana (referencia simple)
                  </p>
                  <p className="text-2xl font-semibold text-blue-400">
                    S/{" "}
                    {detalleCliente.ticket_esperado_proxima_semana.toFixed(2)}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                * La referencia simple usa el ticket promedio histórico del
                cliente en modalidad local. El bloque de abajo usa el modelo
                entrenado para simular distintos horizontes en días.
              </p>

              {/* Bloque de simulación con modelo */}
              <div className="border-t border-slate-800 pt-4 mt-2 space-y-3">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">
                      Simular ticket promedio futuro (modelo)
                    </p>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-slate-300">
                        Horizonte (días):
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={horizonteDias}
                        onChange={(e) =>
                          setHorizonteDias(Number(e.target.value))
                        }
                        className="w-20 rounded-xl bg-slate-900 border border-slate-700 px-2 py-1 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleForecast}
                        className="rounded-xl bg-blue-600 px-3 py-1 text-xs font-semibold hover:bg-blue-500"
                      >
                        Calcular con modelo
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      El modelo utiliza el historial del cliente, su tipo y el
                      plato principal de su última visita para estimar el ticket
                      promedio dentro del horizonte que elijas.
                    </p>
                  </div>

                  <div className="text-right">
                    {loadingForecast && (
                      <p className="text-xs text-slate-300">
                        Calculando predicción…
                      </p>
                    )}
                    {errorForecast && (
                      <p className="text-xs text-red-400">{errorForecast}</p>
                    )}
                    {forecast && !loadingForecast && !errorForecast && (
                      <>
                        <p className="text-xs text-slate-400">
                          Ticket esperado en {forecast.horizonte_dias} días
                          (modelo)
                        </p>
                        <p className="text-2xl font-semibold text-indigo-400">
                          S/ {forecast.ticket_predicho.toFixed(2)}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Referencia histórica actual:{" "}
                          <span className="font-semibold">
                            S/{" "}
                            {detalleCliente.cliente.ticket_promedio.toFixed(2)}
                          </span>
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Top platos del cliente */}
              <div className="space-y-2">
                <h3 className="font-semibold text-sm">
                  Platos donde más gasta este cliente
                </h3>
                {detalleCliente.top_platos.length === 0 && (
                  <p className="text-xs text-slate-500">
                    No hay detalle de platos para este cliente en local.
                  </p>
                )}
                <div className="space-y-2 text-xs">
                  {detalleCliente.top_platos.map((p) => (
                    <div
                      key={p.id_plato}
                      className="border border-slate-700 bg-slate-900/70 rounded-2xl px-3 py-2"
                    >
                      <p className="font-semibold text-sm">{p.nombre}</p>
                      <p className="text-slate-300">
                        Porciones consumidas:{" "}
                        <span className="font-semibold">
                          {p.total_porciones.toFixed(0)}
                        </span>
                      </p>
                      <p className="text-slate-300">
                        Monto asociado:{" "}
                        <span className="font-semibold">
                          S/ {p.monto.toFixed(2)}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}