import React from "react";

interface Props {
  text: string;
  sender: "user" | "bot";
}

export const SmartMessageRenderer: React.FC<Props> = ({ text, sender }) => {
  let parsed: any = null;

  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }

  // --- Si es texto normal ---
  if (!parsed || typeof parsed !== "object") {
    return <span>{text}</span>;
  }

  // --- Si es un JSON → lo convertimos a tarjetas / tablas ---
  return (
    <div className="space-y-3">

      {/* ---------- TARJETAS (para valores simples) ---------- */}
      {Object.entries(parsed).map(([key, value], idx) => {
        // si es objeto o array, no lo ponemos como tarjeta
        if (typeof value === "object") return null;

        return (
          <div
            key={idx}
            className="p-3 rounded-xl bg-blue-600/20 border border-blue-400/30 
                       text-blue-200 shadow-md"
          >
            <p className="text-xs uppercase opacity-60">{key}</p>
            <p className="text-lg font-semibold">{String(value)}</p>
          </div>
        );
      })}

      {/* ---------- TABLAS (para arrays) ---------- */}
      {Object.entries(parsed).map(([key, value], idx) => {
        if (!Array.isArray(value)) return null;

        return (
          <div key={idx} className="overflow-x-auto">
            <p className="text-sm mb-1 text-blue-300 font-semibold">{key}</p>
            <table className="w-full text-xs bg-slate-800 border border-slate-700 rounded-lg">
              <thead className="bg-slate-700 text-slate-200">
                <tr>
                  {Object.keys(value[0] || {}).map((col) => (
                    <th key={col} className="px-2 py-1 border-b border-slate-600">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {value.map((row: any, rIdx: number) => (
                  <tr key={rIdx} className="hover:bg-slate-700/50">
                    {Object.values(row).map((cell: any, cIdx: number) => (
                      <td key={cIdx} className="px-2 py-1 border-b border-slate-600">
                        {String(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}

      {/* ---------- BOTONES SUGERIDOS ---------- */}
      {sender === "bot" && (
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            "Simular margen arroz con pollo",
            "Ver forecast cliente 1 7 días",
            "Proyección rotación 7 días"
          ].map((action, i) => (
            <button
              key={i}
              className="
                px-3 py-1 bg-blue-600/30 text-blue-200 rounded-lg text-xs 
                hover:bg-blue-600/50 transition
              "
              onClick={() => {
                const ev = new CustomEvent("talita-suggested", { detail: action });
                window.dispatchEvent(ev);
              }}
            >
              {action}
            </button>
          ))}
        </div>
      )}

    </div>
  );
};