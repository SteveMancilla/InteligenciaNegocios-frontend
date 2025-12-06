import { useState } from "react";
import { ChatBubble } from "../components/ChatBubble";
import { ChatWidget } from "../components/ChatWidget";

// src/pages/Home.tsx
export function Home() {

  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="space-y-8">

      {/* === CHATBOT FLOATING ELEMENTS === */}
      <ChatBubble onClick={() => setChatOpen(true)} />
      <ChatWidget visible={chatOpen} onClose={() => setChatOpen(false)} />
      {/* ================================= */}

      {/* Hero / presentación */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800/80 px-6 py-6 md:px-8 md:py-7 shadow-lg">
        {/* brillo decorativo */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/30 via-fuchsia-500/30 to-emerald-400/30 blur-3xl opacity-70" />
        <div className="relative space-y-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">
            Bienvenida
          </p>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-50 leading-tight">
            Bienvenido(a) a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-fuchsia-400 to-emerald-300">
              Talita – Inteligencia de Negocios
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">
            Este panel integra análisis operativos y modelos de machine learning
            aplicados al restaurante Talita, permitiendo monitorear márgenes de
            ganancia, ticket promedio y rotación de platos para mejorar la toma
            de decisiones, la planificación de insumos y la rentabilidad.
          </p>

          {/* Chips rápidos */}
          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/70 text-slate-200">
              🍗 Restaurante Talita · Santa Bárbara de Carhuacayán (Junín)
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/70 text-slate-200">
              🤖 Modelos de árbol y K-Means
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/70 text-slate-200">
              📈 Panel de KPIs operativos
            </span>
          </div>
        </div>
      </section>

      {/* Tarjetas resumen de KPIs */}
      <section className="grid gap-4 lg:grid-cols-3">
        {/* KPI 1 */}
        <div className="bg-slate-900/70 rounded-2xl p-5 shadow border border-slate-800/70 hover:border-blue-500/60 hover:shadow-blue-500/10 transition-colors">
          <p className="text-xs font-medium text-slate-400 mb-1">
            KPI 1 · Margen de ganancia por plato
          </p>
          <p className="text-sm text-slate-200 mb-3 leading-relaxed">
            Evalúa la rentabilidad de cada plato y simula precios para ajustar
            el margen objetivo por porción utilizando el modelo de árbol
            entrenado.
          </p>
          <ul className="text-xs text-slate-400 space-y-1">
            <li>• Costo vs precio de venta por plato.</li>
            <li>• Margen teórico y margen estimado por el modelo.</li>
            <li>• Recomendaciones de ajuste de precio/costo.</li>
          </ul>
        </div>

        {/* KPI 2 */}
        <div className="bg-slate-900/70 rounded-2xl p-5 shadow border border-slate-800/70 hover:border-fuchsia-500/60 hover:shadow-fuchsia-500/10 transition-colors">
          <p className="text-xs font-medium text-slate-400 mb-1">
            KPI 2 · Ticket promedio diario (clientes en local)
          </p>
          <p className="text-sm text-slate-200 mb-3 leading-relaxed">
            Analiza cuánto gastan los clientes en modalidad local, identifica
            los que tienen mayores tickets y estima su gasto esperado para los
            próximos días.
          </p>
          <ul className="text-xs text-slate-400 space-y-1">
            <li>• Ticket promedio por día, semana y mes.</li>
            <li>• Clientes con mayor ticket promedio.</li>
            <li>• Predicción de ticket futuro por cliente.</li>
          </ul>
        </div>

        {/* KPI 3 */}
        <div className="bg-slate-900/70 rounded-2xl p-5 shadow border border-slate-800/70 hover:border-emerald-500/60 hover:shadow-emerald-500/10 transition-colors">
          <p className="text-xs font-medium text-slate-400 mb-1">
            KPI 3 · Rotación de platos
          </p>
          <p className="text-sm text-slate-200 mb-3 leading-relaxed">
            Clasifica los platos en rotación alta, media o baja y estima su
            demanda semanal a partir del comportamiento de los últimos meses.
          </p>
          <ul className="text-xs text-slate-400 space-y-1">
            <li>• Identificación de platos “estrella” y platos en riesgo.</li>
            <li>• Demanda semanal esperada para planificar compras.</li>
            <li>• Soporte para decisiones de menú y promociones.</li>
          </ul>
        </div>
      </section>

      {/* Sobre el restaurante */}
      <section className="space-y-6">
        <div className="bg-slate-900/70 rounded-2xl p-5 md:p-6 border border-slate-800/80 shadow">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">🍽️</span>
            <h2 className="text-lg md:text-xl font-semibold">
              Sobre el Restaurante Talita
            </h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-2">
            Talita es una pollería–restaurante ubicada en Santa Bárbara de
            Carhuacayán (Junín). Atiende en modalidad local y delivery, y es
            administrada por un equipo familiar. A pesar de su actividad
            continua, enfrenta desafíos como falta de registros digitales,
            escasa trazabilidad de ventas, dificultades en el control de
            inventarios y decisiones reactivas sin soporte en datos.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            Este dashboard busca transformar el negocio en una organización
            <span className="font-semibold text-slate-100"> data-driven </span>
            mediante KPIs estratégicos y modelos predictivos que permitan
            mejorar rentabilidad, estabilidad operativa y planificación de
            compras.
          </p>
        </div>

        {/* Planteamiento del problema (versión en párrafos) */}
        <div className="bg-slate-900/70 rounded-2xl p-5 md:p-6 border border-slate-800/80 shadow">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg text-yellow-400">⚠️</span>
            <h2 className="text-lg md:text-xl font-semibold">
              Planteamiento del problema
            </h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-2">
            El restaurante Pollería Talita enfrenta un problema central: no
            cuenta con una gestión basada en datos que le permita comprender,
            controlar y optimizar su rentabilidad diaria. La información de
            ventas, costos e inventario se registra de forma manual y dispersa,
            lo que dificulta identificar con precisión qué platos generan mayor
            margen de ganancia (KPI 1), cómo varía el ticket promedio diario
            por cliente (KPI 2) y qué tan eficiente es la rotación de platos e
            insumos (KPI 3).
          </p>
          <p className="text-sm text-slate-300 leading-relaxed mb-2">
            Esta falta de visibilidad provoca decisiones reactivas, compras
            ineficientes, costos elevados y variaciones inesperadas en la
            utilidad diaria. El negocio necesita una solución analítica que
            integre estos indicadores y permita descubrir patrones de
            comportamiento que expliquen por qué la rentabilidad se mantiene
            baja o inestable.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            El modelo de Árbol de Decisión se adopta como eje de la solución
            porque permite identificar, de manera clara y visual, qué variables
            influyen simultáneamente en el margen, el ticket promedio y el
            consumo de platos. A través de reglas comprensibles, el panel
            traduce esos patrones en recomendaciones concretas sobre precios,
            porciones, promociones y abastecimiento, apoyando decisiones
            inmediatas y sostenibles para Talita.
          </p>
        </div>
      </section>

      {/* KPIs estratégicos del proyecto */}
      <section className="bg-slate-900/70 rounded-2xl p-5 md:p-6 border border-slate-800/80 shadow space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-pink-400 text-lg">📌</span>
          <h2 className="text-lg md:text-xl font-semibold">
            KPIs estratégicos del proyecto
          </h2>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          El panel se organiza en tres KPIs principales que se conectan entre
          sí:
        </p>
        <div className="grid gap-3 md:grid-cols-3 text-sm text-slate-300">
          <div className="bg-slate-950/60 rounded-2xl border border-slate-800/80 p-4">
            <p className="font-semibold mb-1">Rentabilidad por plato</p>
            <p className="text-xs text-slate-400">
              Medimos el margen de ganancia por porción y simulamos diferentes
              precios para asegurar márgenes sostenibles sin perder
              competitividad.
            </p>
          </div>
          <div className="bg-slate-950/60 rounded-2xl border border-slate-800/80 p-4">
            <p className="font-semibold mb-1">Ticket promedio por cliente</p>
            <p className="text-xs text-slate-400">
              Analizamos cuánto gasta cada cliente en local y usamos modelos
              predictivos para estimar su ticket futuro y diseñar promociones.
            </p>
          </div>
          <div className="bg-slate-950/60 rounded-2xl border border-slate-800/80 p-4">
            <p className="font-semibold mb-1">Rotación y demanda de platos</p>
            <p className="text-xs text-slate-400">
              Clasificamos platos según su rotación y estimamos demanda semanal
              para mejorar compras de insumos y decisiones de menú.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}