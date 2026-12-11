import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { CabeceraPagina } from "@/components/ui";
import { Flecha, Mail, Reloj, Telefono, Ubicacion, WhatsApp } from "@/components/icons";
import { getConfiguracion, getContacto, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto y turnos",
  description: "Pedí tu turno por WhatsApp o dejá tu consulta. Lugares de atención y horarios.",
};

export default async function ContactoPagina() {
  const [c, contacto] = await Promise.all([getConfiguracion(), getContacto()]);

  return (
    <>
      <CabeceraPagina etiqueta="Turnos" titulo="Contacto y turnos" texto={contacto.intro} />

      <section className="mx-auto grid max-w-7xl gap-16 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-10 lg:py-24">
        {/* Columna izquierda: formas de contacto */}
        <div>
          <a
            href={whatsappLink(c.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 rounded-2xl bg-whatsapp p-6 text-white transition-transform hover:-translate-y-0.5"
          >
            <WhatsApp className="size-10 shrink-0" />
            <span className="flex-1">
              <span className="block text-xl font-semibold">Pedí tu turno por WhatsApp</span>
              <span className="block text-white/90">Es la forma más rápida</span>
            </span>
            <Flecha className="size-6 transition-transform group-hover:translate-x-1" />
          </a>

          <ul className="mt-8 space-y-5 text-lg">
            {c.telefono && (
              <li>
                <a href={`tel:${c.telefono.replace(/[^\d+]/g, "")}`} className="flex items-center gap-4 text-tinta hover:text-azul">
                  <span className="grid size-11 place-items-center rounded-full bg-celeste-claro text-azul">
                    <Telefono />
                  </span>
                  {c.telefono}
                </a>
              </li>
            )}
            {c.email && (
              <li>
                <a href={`mailto:${c.email}`} className="flex items-center gap-4 break-all text-tinta hover:text-azul">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-celeste-claro text-azul">
                    <Mail />
                  </span>
                  {c.email}
                </a>
              </li>
            )}
          </ul>

          {contacto.sedes.length > 0 && (
            <>
              <h2 className="mt-14 text-sm font-semibold uppercase tracking-[0.14em] text-azul">Lugares de atención</h2>
              <ul className="mt-6 space-y-4">
                {contacto.sedes.map((s) => (
                  <li
                    key={s.nombre}
                    className="grid overflow-hidden rounded-2xl border border-linea sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
                  >
                    <div className="p-6">
                      <p className="text-lg font-semibold text-tinta">{s.nombre}</p>
                      <p className="mt-3 flex gap-3">
                        <Ubicacion className="mt-0.5 size-5 shrink-0 text-azul" />
                        {s.direccion}
                      </p>
                      {s.horarios && (
                        <p className="mt-2 flex gap-3">
                          <Reloj className="mt-0.5 size-5 shrink-0 text-azul" />
                          {s.horarios}
                        </p>
                      )}
                      {s.telefono && (
                        <p className="mt-2 flex gap-3">
                          <Telefono className="mt-0.5 size-5 shrink-0 text-azul" />
                          {s.telefono}
                        </p>
                      )}
                      {s.mapaUrl && (
                        <a
                          href={s.mapaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-azul hover:underline"
                        >
                          Cómo llegar <Flecha className="size-4" />
                        </a>
                      )}
                    </div>
                    {/* Mapa de la dirección: ocupa el resto de la tarjeta */}
                    <iframe
                      title={`Mapa: ${s.nombre}, ${s.direccion}`}
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(s.direccion)}&z=16&output=embed`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-56 w-full border-0 border-t border-linea sm:h-full sm:min-h-60 sm:border-l sm:border-t-0"
                    />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Columna derecha: formulario */}
        <div>
          <h2 className="text-3xl font-light uppercase text-azul sm:text-4xl">Dejanos tu consulta</h2>
          <p className="mt-4 text-lg">Completá el formulario y te contactamos para coordinar el turno.</p>
          <div className="mt-10">
            <ContactForm whatsapp={c.whatsapp} nombreDoctor={c.nombre} />
          </div>
        </div>
      </section>
    </>
  );
}
