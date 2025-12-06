import React, { useState, useEffect, useRef } from "react";

// COMPONENTE RENDER BONITO PARA JSON
function PrettyMessage({ text }: { text: string }) {
  let parsed: any = null;

  try {
    parsed = JSON.parse(text);
  } catch {
    return <pre className="text-xs whitespace-pre-wrap">{text}</pre>;
  }

  // Si es texto plano
  if (typeof parsed !== "object" || parsed === null) {
    return <pre className="text-xs whitespace-pre-wrap">{text}</pre>;
  }

  return (
    <div className="space-y-3">

      {/* --- TARJETAS AUTOMÁTICAS --- */}
      {Object.entries(parsed).map(([key, value], i) => {
        if (typeof value === "object") return null;
        return (
          <div
            key={i}
            className="p-3 bg-blue-600/20 border border-blue-400/40 rounded-xl shadow text-blue-200"
          >
            <p className="text-xs uppercase opacity-60">{key}</p>
            <p className="text-lg font-semibold">{String(value)}</p>
          </div>
        );
      })}

      {/* --- TABLAS AUTOMÁTICAS --- */}
      {Object.entries(parsed).map(([key, value], i) => {
        if (!Array.isArray(value)) return null;
        if (!value.length) return null;

        return (
          <div key={i} className="overflow-x-auto">
            <p className="text-sm mb-1 text-blue-300">{key}</p>
            <table className="w-full text-xs bg-slate-800 border border-slate-700 rounded-lg">
              <thead className="bg-slate-700 text-slate-200">
                <tr>
                  {Object.keys(value[0]).map((col) => (
                    <th key={col} className="px-2 py-1 border-b border-slate-600">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {value.map((row: any, r) => (
                  <tr key={r} className="hover:bg-slate-700/50">
                    {Object.values(row).map((cell: any, c) => (
                      <td key={c} className="px-2 py-1 border-b border-slate-600">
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

      {/* --- BOTONES SUGERIDOS --- */}
      <div className="flex flex-wrap gap-2 mt-2">
        {[
          "simula margen arroz con pollo costo 10 precio 15 margen 30",
          "forecast cliente juan 7 dias",
          "proyeccion 7 dias"
        ].map((b, i) => (
          <button
            key={i}
            onClick={() => {
              const ev = new CustomEvent("talita-suggest", { detail: b });
              window.dispatchEvent(ev);
            }}
            className="px-3 py-1 bg-blue-600/30 text-blue-200 rounded-md text-xs hover:bg-blue-600/50"
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
}


// =============================================================
//   CHAT WIDGET PRINCIPAL — MEJORADO SIN ROMPER NADA
// =============================================================
interface ChatWidgetProps {
  visible: boolean;
  onClose: () => void;
}

interface Message {
  sender: "user" | "bot";
  text: string;
  formatted?: boolean;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ visible, onClose }) => {

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // --- Cargar historial ---
  useEffect(() => {
    const saved = localStorage.getItem("talita_chat_history");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  // --- Guardar historial ---
  useEffect(() => {
    localStorage.setItem("talita_chat_history", JSON.stringify(messages));
  }, [messages]);

  // --- Auto scroll ---
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, botTyping]);


  // --- Botones sugeridos rellenan input ---
  useEffect(() => {
    function fill(ev: any) {
      setInput(ev.detail);
    }
    window.addEventListener("talita-suggest", fill);
    return () => window.removeEventListener("talita-suggest", fill);
  }, []);


  // --- Burbuja de bienvenida ---
  useEffect(() => {
    if (visible && messages.length === 0) {
      setTimeout(() => {
        setMessages([
          {
            sender: "bot",
            text: "¡Hola! Soy Talita AI 👋\n¿Cómo puedo ayudarte hoy?",
            formatted: true,
          },
        ]);
      }, 300);
    }
  }, [visible]);


  // --- Enviar mensaje ---
  async function sendMessage() {
    if (!input.trim()) return;

    const text = input;
    setInput("");

    setMessages((p) => [...p, { sender: "user", text }]);
    setBotTyping(true);

    try {
      const res = await fetch("https://inteligencianegocios-backend.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      let readable = "";
      let formatted = false;

      if (typeof data === "object") {
        readable = JSON.stringify(data, null, 2);
        formatted = true;
      } else {
        readable = data;
      }

      setTimeout(() => {
        setBotTyping(false);
        setMessages((p) => [...p, { sender: "bot", text: readable, formatted }]);
      }, 600);

    } catch {
      setBotTyping(false);
      setMessages((p) => [...p, { sender: "bot", text: "⚠ Error: servidor no disponible." }]);
    }
  }


  if (!visible) return null;


  return (
    <div
      className="
        fixed bottom-24 right-6 z-50
        w-[28rem] h-[36rem]
        bg-slate-900/95 backdrop-blur-xl
        rounded-2xl border border-slate-700 shadow-xl
        flex flex-col overflow-hidden
      "
    >

      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="flex items-center gap-3">
          <img src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png" className="w-8 h-8 rounded-full" />
          <div>
            <p className="font-semibold">Talita AI</p>
            <p className="text-xs text-blue-100">Online ahora</p>
          </div>
        </div>
        <button onClick={onClose} className="text-xl hover:text-red-300">×</button>
      </div>


      {/* MENSAJES */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex items-start gap-3 ${
              m.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >

            {m.sender === "bot" && (
              <img src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png" className="w-8 h-8 rounded-full" />
            )}

            <div
              className={`px-4 py-2 max-w-[70%] rounded-2xl shadow whitespace-pre-wrap
              ${
                m.sender === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-slate-700 text-slate-100 rounded-bl-none"
              }`}
            >
              {m.formatted ? (
                <PrettyMessage text={m.text} />
              ) : (
                m.text
              )}
            </div>

            {m.sender === "user" && (
              <img src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png" className="w-8 h-8 rounded-full" />
            )}
          </div>
        ))}

        {botTyping && (
          <div className="flex items-center gap-3 text-slate-300">
            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png" className="w-7 h-7 rounded-full" />
            <div className="bg-slate-700 px-4 py-2 rounded-2xl">
              escribiendo...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>


      {/* INPUT */}
      <div className="flex items-center gap-2 px-3 py-2 bg-slate-800 border-t border-slate-700">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-1 px-4 py-2 rounded-xl bg-slate-700 text-white placeholder-slate-400"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow"
        >
          Enviar
        </button>
      </div>

    </div>
  );
};