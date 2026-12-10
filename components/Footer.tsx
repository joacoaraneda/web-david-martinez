import Link from "next/link";
import { getContacto, whatsappLink } from "@/lib/content";
import type { Configuracion } from "@/lib/types";
import { NAV } from "@/lib/nav";
import { Instagram, Linkedin, Mail, Telefono, Ubicacion, WhatsApp, Youtube } from "./icons";

export default async function Footer({ config: c }: { config: Configuracion }) {
  const contacto = await getContacto();
  const redes = [
    { href: c.instagram, label: "Instagram", Icono: Instagram },
    { href: c.linkedin, label: "LinkedIn", Icono: Linkedin },
    { href: c.youtube, label: "YouTube", Icono: Youtube },
  ].filter((r) => r.href);

  return (
    <footer className="bg-azul-oscuro text-white/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-1">
          <p className="text-xl font-semibold text-white">{c.nombre}</p>
          <p className="mt-1 text-sm uppercase tracking-[0.18em] text-celeste">{c.especialidad}</p>
          {c.matriculas.length > 0 && (
            <p className="mt-4 text-sm">{c.matriculas.map((m) => `${m.tipo} ${m.numero}`).join(" · ")}</p>
          )}
          {redes.length > 0 && (
            <div className="mt-6 flex gap-3">
              {redes.map(({ href, label, Icono }) => (
                <a
                  key={label}
                  href={href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-azul-oscuro"
                >
                  <Icono className="size-5" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Secciones</p>
          <ul className="mt-5 space-y-3 text-[15px]">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Contacto</p>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li>
              <a href={whatsappLink(c.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <WhatsApp className="mt-0.5 size-5 shrink-0" /> WhatsApp para turnos
              </a>
            </li>
            {c.telefono && (
              <li>
                <a href={`tel:${c.telefono.replace(/[^\d+]/g, "")}`} className="flex gap-3 hover:text-white">
                  <Telefono className="mt-0.5 size-5 shrink-0" /> {c.telefono}
                </a>
              </li>
            )}
            {c.email && (
              <li>
                <a href={`mailto:${c.email}`} className="flex gap-3 break-all hover:text-white">
                  <Mail className="mt-0.5 size-5 shrink-0" /> {c.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Lugares de atención</p>
          <ul className="mt-5 space-y-4 text-[15px]">
            {contacto.sedes.map((s) => (
              <li key={s.nombre} className="flex gap-3">
                <Ubicacion className="mt-0.5 size-5 shrink-0" />
                <span>
                  <span className="block text-white">{s.nombre}</span>
                  {s.direccion}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/60 sm:flex-row sm:justify-between sm:px-6 lg:px-10">
          <p>
            © {c.nombre}. La información de este sitio es orientativa y no reemplaza la consulta médica.
          </p>
          <p>
            Sitio por{" "}
            <a
              href="https://www.instagram.com/olivadigitalmedia"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Oliva Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
