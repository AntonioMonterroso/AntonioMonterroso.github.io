"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageSquareText, SendHorizontal, X } from "lucide-react";
import { useT } from "@/components/prefs";

/**
 * Chat propio del Asistente Monterroso. Habla con la función «chat-web» de Supabase,
 * que guarda la llave de Claude lejos de la página. Se maneja desde Control
 * (Dev Studio › Asistente de la página): ahí se enciende, se cambian el saludo y las
 * preguntas, y llegan los prospectos. Pesa unos pocos KB y no carga nada de terceros.
 */
const API = "https://mrujxfkrvzfotvxgfadg.supabase.co/functions/v1/chat-web";
const LLAVE = "mds-chat";
const MAX_LETRAS = 600;

interface Mensaje { rol: "usuario" | "asistente"; texto: string }
interface Guardado { conversacion: string; mensajes: Mensaje[] }

function leerGuardado(): Guardado | null {
  try {
    const g = JSON.parse(sessionStorage.getItem(LLAVE) ?? "null") as Guardado | null;
    return g && typeof g.conversacion === "string" && Array.isArray(g.mensajes) ? g : null;
  } catch {
    return null;
  }
}

function nuevoId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (Number(c) ^ (Math.random() * 16) >> (Number(c) / 4)).toString(16));
}

async function pedir(cuerpo: unknown): Promise<{ ok: boolean; datos: Record<string, unknown> }> {
  const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
  let datos: Record<string, unknown> = {};
  try { datos = (await r.json()) as Record<string, unknown>; } catch { datos = {}; }
  return { ok: r.ok, datos };
}

export function ChatAsistente() {
  const t = useT();
  const [listo, setListo] = useState(false);
  const [nombre, setNombre] = useState("Asistente Monterroso");
  const [bienvenida, setBienvenida] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [conv, setConv] = useState<Guardado>({ conversacion: "", mensajes: [] });
  const [texto, setTexto] = useState("");
  const [esperando, setEsperando] = useState(false);
  const [error, setError] = useState("");
  const lista = useRef<HTMLOListElement>(null);
  const entrada = useRef<HTMLTextAreaElement>(null);

  // Pregunta si el chat está encendido cuando la página ya terminó de cargar, para no estorbarla.
  useEffect(() => {
    let vivo = true;
    const revisar = () => {
      pedir({ tarea: "inicio" })
        .then(({ ok, datos }) => {
          if (!vivo || !ok || datos.activo !== true) return;
          if (typeof datos.nombre === "string") setNombre(datos.nombre);
          if (typeof datos.bienvenida === "string") setBienvenida(datos.bienvenida);
          const g = leerGuardado();
          if (g) setConv(g);
          setListo(true);
          document.documentElement.dataset.chat = "1";
        })
        .catch(() => undefined);
    };
    const ocioso = typeof window.requestIdleCallback === "function";
    const id = ocioso ? window.requestIdleCallback(revisar, { timeout: 4000 }) : window.setTimeout(revisar, 2500);
    return () => {
      vivo = false;
      if (ocioso) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      delete document.documentElement.dataset.chat;
    };
  }, []);

  useEffect(() => {
    if (!abierto) return;
    entrada.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAbierto(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [abierto]);

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: "smooth" });
  }, [conv.mensajes.length, esperando, abierto]);

  const guardar = (g: Guardado) => {
    setConv(g);
    try { sessionStorage.setItem(LLAVE, JSON.stringify(g)); } catch { /* sin almacenamiento: sigue en memoria */ }
  };

  const enviar = async (e?: FormEvent) => {
    e?.preventDefault();
    const limpio = texto.trim().slice(0, MAX_LETRAS);
    if (!limpio || esperando) return;
    const base: Guardado = { conversacion: conv.conversacion || nuevoId(), mensajes: [...conv.mensajes, { rol: "usuario", texto: limpio }] };
    guardar(base);
    setTexto("");
    setError("");
    setEsperando(true);
    try {
      const { ok, datos } = await pedir({ tarea: "chat", conversacion: base.conversacion, mensajes: base.mensajes.slice(-20) });
      if (ok && typeof datos.texto === "string") {
        guardar({ ...base, mensajes: [...base.mensajes, { rol: "asistente", texto: datos.texto }] });
      } else {
        setError(typeof datos.mensaje === "string" ? datos.mensaje : t("No pude responder ahora. Intente otra vez.", "I couldn't answer right now. Please try again."));
      }
    } catch {
      setError(t("No hay conexión. Revise su internet e intente otra vez.", "No connection. Check your internet and try again."));
    }
    setEsperando(false);
  };

  if (!listo) return null;

  return (
    <>
      <button
        type="button"
        className="chat-fab"
        data-abierto={abierto}
        onClick={() => setAbierto((a) => !a)}
        aria-expanded={abierto}
        aria-controls="chat-asistente"
        aria-label={abierto ? t("Cerrar el chat", "Close chat") : t("Abrir el chat con el asistente", "Open chat with the assistant")}
      >
        {abierto ? <X className="size-6" aria-hidden="true" /> : <MessageSquareText className="size-6" aria-hidden="true" />}
      </button>
      {abierto && (
        <section id="chat-asistente" className="chat-panel" role="dialog" aria-label={nombre}>
          <header className="chat-cabeza">
            <span className="chat-avatar" aria-hidden="true">M</span>
            <div>
              <b>{nombre}</b>
              <small>{t("Asistente virtual · Antonio le escribe en persona", "Virtual assistant · Antonio follows up in person")}</small>
            </div>
            <button type="button" className="chat-cerrar" onClick={() => setAbierto(false)} aria-label={t("Cerrar el chat", "Close chat")}>
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>
          <ol className="chat-lista" ref={lista} aria-live="polite">
            {bienvenida && <li className="chat-burbuja" data-rol="asistente">{bienvenida}</li>}
            {conv.mensajes.map((m, i) => (
              <li key={i} className="chat-burbuja" data-rol={m.rol}>{m.texto}</li>
            ))}
            {esperando && <li className="chat-burbuja chat-escribiendo" data-rol="asistente" aria-label={t("Escribiendo", "Typing")}><i /><i /><i /></li>}
            {error && <li className="chat-error" role="alert">{error}</li>}
          </ol>
          <form className="chat-forma" onSubmit={enviar}>
            <textarea
              ref={entrada}
              value={texto}
              maxLength={MAX_LETRAS}
              rows={1}
              placeholder={t("Escriba su mensaje…", "Type your message…")}
              aria-label={t("Su mensaje", "Your message")}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void enviar(); } }}
            />
            <button type="submit" disabled={!texto.trim() || esperando} aria-label={t("Enviar", "Send")}>
              <SendHorizontal className="size-5" aria-hidden="true" />
            </button>
          </form>
          <p className="chat-nota">{t("Sus datos solo los ve Antonio.", "Only Antonio sees your details.")}</p>
        </section>
      )}
    </>
  );
}
