"use client";

import { useState } from "react";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Estado = "inicial" | "enviando" | "ok" | "error";

export default function ContactForm({ whatsapp, nombreDoctor }: { whatsapp: string; nombreDoctor: string }) {
  const [estado, setEstado] = useState<Estado>("inicial");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = new FormData(form);
    if (datos.get("botcheck")) return; // trampa para robots

    const nombre = String(datos.get("nombre") || "");
    const telefono = String(datos.get("telefono") || "");
    const email = String(datos.get("email") || "");
    const cobertura = String(datos.get("cobertura") || "");
    const mensaje = String(datos.get("mensaje") || "");

    // Sin clave de web3forms: se abre WhatsApp con el mensaje ya escrito
    if (!WEB3FORMS_KEY) {
      const texto = [
        `Hola, soy ${nombre}.`,
        mensaje,
        cobertura && `Cobertura: ${cobertura}`,
        telefono && `Teléfono: ${telefono}`,
        email && `Email: ${email}`,
      ]
        .filter(Boolean)
        .join("\n");
      window.open(`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
      setEstado("ok");
      form.reset();
      return;
    }

    setEstado("enviando");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nueva consulta web – ${nombre}`,
          from_name: `Web ${nombreDoctor}`,
          Nombre: nombre,
          Teléfono: telefono,
          email,
          "Obra social / prepaga": cobertura,
          Mensaje: mensaje,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setEstado("ok");
      form.reset();
    } catch {
      setEstado("error");
    }
  }

  if (estado === "ok") {
    return (
      <div className="rounded-2xl bg-celeste-claro p-8 text-center sm:p-12" role="status">
        <p className="text-2xl font-light uppercase text-azul">¡Gracias por tu consulta!</p>
        <p className="mt-3 text-lg">Te vamos a responder a la brevedad.</p>
        <button
          type="button"
          onClick={() => setEstado("inicial")}
          className="mt-6 text-sm font-semibold uppercase tracking-wide text-azul underline-offset-4 hover:underline"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  const campo =
    "mt-2 block w-full rounded-xl border border-linea bg-white px-4 py-3.5 text-base text-tinta outline-none transition-colors placeholder:text-texto/50 focus:border-azul focus:ring-2 focus:ring-azul/15";
  const etiqueta = "text-sm font-semibold text-tinta";

  return (
    <form onSubmit={enviar} className="grid gap-5 sm:grid-cols-2">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="sm:col-span-2">
        <span className={etiqueta}>Nombre y apellido *</span>
        <input name="nombre" required autoComplete="name" className={campo} />
      </label>
      <label>
        <span className={etiqueta}>Teléfono *</span>
        <input name="telefono" type="tel" required autoComplete="tel" className={campo} />
      </label>
      <label>
        <span className={etiqueta}>Email</span>
        <input name="email" type="email" autoComplete="email" className={campo} />
      </label>
      <label className="sm:col-span-2">
        <span className={etiqueta}>Obra social / prepaga</span>
        <input name="cobertura" placeholder="Ej: OSDE 310, particular…" className={campo} />
      </label>
      <label className="sm:col-span-2">
        <span className={etiqueta}>Motivo de la consulta *</span>
        <textarea name="mensaje" required rows={5} className={`${campo} resize-y`} />
      </label>
      {estado === "error" && (
        <p className="text-sm text-red-700 sm:col-span-2" role="alert">
          No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={estado === "enviando"}
          className="inline-flex w-full items-center justify-center rounded-full bg-azul px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-azul-oscuro disabled:opacity-60 sm:w-auto"
        >
          {estado === "enviando" ? "Enviando…" : "Enviar consulta"}
        </button>
        <p className="mt-3 text-xs text-texto/80">
          Tus datos se usan solo para responder tu consulta. Ante una urgencia, acudí a la guardia más cercana.
        </p>
      </div>
    </form>
  );
}
