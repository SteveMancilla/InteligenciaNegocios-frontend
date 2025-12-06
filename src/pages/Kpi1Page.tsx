// src/pages/Kpi1Page.tsx
import { useEffect, useState } from "react";

type Plato = {
  id_plato: number;
  nombre: string;
  categoria: string;
  precio: number;
  costo: number;
};

type ResultadoSimulacion = {
  plato: string;
  categoria: string;
  costo_usado: number;
  precio_simulado: number;
  utilidad_teorica_soles: number;
  margen_teorico_pct: number;
  margen_objetivo_pct: number;
  precio_objetivo: number | null;
  margen_model_soles: number;
  margen_model_pct: number;
  diff_pct: number;
  clasificacion: "bajo" | "alineado" | "alto";
  mensaje: string;
};

const API_BASE = "https://inteligencianegocios-backend.onrender.com/api";

export function Kpi1Page() {
  const [platos, setPlatos] = useState<Plato[]>([]);
  const [selectedPlatoId, setSelectedPlatoId] = useState<number | "">("");
  const [costo, setCosto] = useState<string>("");
  const [precioSimulado, setPrecioSimulado] = useState<string>("");
  const [margenObjetivo, setMargenObjetivo] = useState<string>("30");
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<ResultadoSimulacion | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Cargar lista de platos
  useEffect(() => {
    const fetchPlatos = async () => {
      try {
        const res = await fetch(`${API_BASE}/kpi1/platos`);
        if (!res.ok) throw new Error("No se pudo obtener la lista de platos.");

        const data: Plato[] = await res.json();
        setPlatos(data);

        if (data.length > 0) {
          const p = data[0];
          setSelectedPlatoId(p.id_plato);
          setCosto(p.costo.toString());
          setPrecioSimulado(p.precio.toString());
        }
      } catch (err: any) {
        console.error(err);
        setErrorMsg(err.message || "Error al cargar platos.");
      }
    };

    fetchPlatos();
  }, []);

  const handleChangePlato = (idStr: string) => {
    const id = idStr ? Number(idStr) : "";
    setSelectedPlatoId(id);
    setResultado(null);

    if (id !== "") {
      const plato = platos.find((p) => p.id_plato === id);
      if (plato) {
        setCosto(plato.costo.toString());
        setPrecioSimulado(plato.precio.toString());
      }
    }
  };

  const handleSimular = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setResultado(null);

    if (!selectedPlatoId) {
      setErrorMsg("Selecciona un plato.");
      return;
    }

    const costoNum = Number(costo);
    const precioNum = Number(precioSimulado);
    const margenNum = Number(margenObjetivo);

    if (!costoNum || !precioNum || !margenNum) {
      setErrorMsg("Completa costo, precio a simular y margen objetivo.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/kpi1/simular`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_plato: selectedPlatoId,
          costo: costoNum,
          precio_simulado: precioNum,
          margen_objetivo: margenNum,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Error al simular.");
      }

      const data: ResultadoSimulacion = await res.json();
      setResultado(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Error al simular.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold">
          KPI 1 – Margen de ganancia por plato
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl">
          Aquí podrás ver la rentabilidad de cada plato y simular qué margen de
          ganancia obtendrías con distintos precios. El sistema combina un
          cálculo teórico (precio y costo que ingresas) con la utilidad
          esperada por porción estimada por el modelo de árbol entrenado.
        </p>
      </header>

      <div className="grid md:grid-cols-[2fr,1.6fr] gap-6">
        {/* Formulario */}
        <form
          onSubmit={handleSimular}
          className="bg-slate-900/70 rounded-2xl p-4 md:p-5 shadow space-y-4"
        >
          <h2 className="font-semibold text-lg mb-2">
            Simular margen y utilidad por plato
          </h2>

          {/* Plato */}
          <div className="space-y-1">
            <label className="text-sm text-slate-300">
              Plato (elige de la carta)
            </label>
            <select
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-sm"
              value={selectedPlatoId}
              onChange={(e) => handleChangePlato(e.target.value)}
            >
              {platos.map((p) => (
                <option key={p.id_plato} value={p.id_plato}>
                  {p.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Costo y precio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-sm text-slate-300">Costo actual (S/)</label>
              <input
                type="number"
                min={0}
                step="0.1"
                className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-sm"
                value={costo}
                onChange={(e) => setCosto(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-300">
                Precio a simular (S/)
              </label>
              <input
                type="number"
                min={0}
                step="0.1"
                className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-sm"
                value={precioSimulado}
                onChange={(e) => setPrecioSimulado(e.target.value)}
              />
            </div>
          </div>

          {/* Margen objetivo */}
          <div className="space-y-1">
            <label className="text-sm text-slate-300">
              Margen objetivo (% sobre el precio de venta)
            </label>
            <input
              type="number"
              min={5}
              max={80}
              step="1"
              className="w-full md:w-40 rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-sm"
              value={margenObjetivo}
              onChange={(e) => setMargenObjetivo(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-red-400">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Calculando..." : "Calcular margen y utilidad"}
          </button>
        </form>

        {/* Resultado */}
        <div className="space-y-4">
          <div className="bg-slate-900/70 rounded-2xl p-4 md:p-5 shadow">
            <h3 className="font-semibold mb-3 text-lg">Resultado</h3>

            {!resultado ? (
              <p className="text-sm text-slate-400">
                Selecciona un plato, ajusta costo, precio y margen objetivo, y
                luego haz clic en{" "}
                <span className="font-semibold">
                  “Calcular margen y utilidad”.
                </span>
              </p>
            ) : (
              <div className="space-y-3 text-sm">
                <p>
                  Para <span className="font-semibold">{resultado.plato}</span>{" "}
                  ({resultado.categoria}) con:
                </p>
                <ul className="text-xs text-slate-300 space-y-1 ml-4 list-disc">
                  <li>Costo usado: S/ {resultado.costo_usado.toFixed(2)}</li>
                  <li>Precio simulado: S/ {resultado.precio_simulado.toFixed(2)}</li>
                </ul>

                <div className="grid md:grid-cols-3 gap-3 text-xs md:text-sm mt-2">
                  <div>
                    <p className="text-slate-400">Utilidad teórica por porción</p>
                    <p className="font-semibold">
                      S/ {resultado.utilidad_teorica_soles.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Margen teórico</p>
                    <p className="font-semibold">
                      {resultado.margen_teorico_pct.toFixed(1)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Margen objetivo</p>
                    <p className="font-semibold">
                      {resultado.margen_objetivo_pct.toFixed(1)}%
                    </p>
                  </div>
                </div>

                {resultado.precio_objetivo && (
                  <p className="text-xs text-slate-400 mt-1">
                    Para lograr exactamente un margen objetivo de{" "}
                    {resultado.margen_objetivo_pct.toFixed(1)}%, el precio
                    teórico debería ser aproximadamente{" "}
                    <span className="font-semibold">
                      S/ {resultado.precio_objetivo.toFixed(2)}
                    </span>
                    .
                  </p>
                )}

                <div className="grid md:grid-cols-2 gap-3 text-xs md:text-sm mt-3">
                  <div>
                    <p className="text-slate-400">
                      Utilidad esperada por porción (modelo)
                    </p>
                    <p className="font-semibold">
                      S/ {resultado.margen_model_soles.toFixed(2)} (
                      {resultado.margen_model_pct.toFixed(1)}%)
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Estimada a partir del histórico con el árbol de decisión.
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Comparación con el objetivo</p>
                    <p className="font-semibold">
                      Diferencia vs objetivo:{" "}
                      {resultado.diff_pct >= 0 ? "+" : ""}
                      {resultado.diff_pct.toFixed(1)} puntos porcentuales
                    </p>
                  </div>
                </div>

                <div className="mt-2">
                  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-slate-800 border border-slate-700">
                    {resultado.clasificacion === "bajo" && "⚠️ Margen bajo"}
                    {resultado.clasificacion === "alineado" &&
                      "✅ Margen alineado al objetivo"}
                    {resultado.clasificacion === "alto" &&
                      "💰 Margen alto (precio elevado)"}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mt-1">
                  {resultado.mensaje}
                </p>
              </div>
            )}
          </div>

          <div className="bg-slate-900/50 rounded-2xl p-4 shadow text-xs text-slate-400">
            ℹ️ La parte “teórica” se calcula con las fórmulas de margen usando el
            costo y el precio que ingresas. La utilidad del modelo proviene del
            árbol de decisión entrenado con tu histórico y te da una idea de
            cuánta ganancia por porción se ha observado en la realidad para
            platos similares.
          </div>
        </div>
      </div>
    </section>
  );
}