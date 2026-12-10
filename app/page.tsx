import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { Notas } from "@/components/Notas";
import { LugaresTrabajo, Matriculas } from "@/components/Credenciales";
import { BotonContorno, Etiqueta, FilaLink, Titulo } from "@/components/ui";
import { Mas, WhatsApp } from "@/components/icons";
import {
  getConfiguracion,
  getEspecialidades,
  getInicio,
  getPreguntas,
  getSobreMi,
  whatsappLink,
} from "@/lib/content";
import { imgUrl } from "@/lib/sanity";
import { slug } from "@/lib/slug";

export default async function Inicio() {
  const [c, inicio, esp, sobre, faq] = await Promise.all([
    getConfiguracion(),
    getInicio(),
    getEspecialidades(),
    getSobreMi(),
    getPreguntas(),
  ]);
  const matriculasTexto = c.matriculas.map((m) => `${m.tipo} ${m.numero}`).join(" · ");
  const imagenEsp = esp.items.find((e) => e.imagen?.url)?.imagen;

  return (
    <>
      <HeroSlider slides={inicio.slides} especialidad={c.especialidad} matriculas={matriculasTexto || c.nombre} />

      {/* Presentación */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <Etiqueta>{c.nombre}</Etiqueta>
          <Titulo className="mt-6">{inicio.introTitulo}</Titulo>
        </div>
        <div className="flex flex-col justify-end gap-8">
          <p className="text-lg leading-relaxed sm:text-xl">{inicio.introTexto}</p>
          <Matriculas matriculas={c.matriculas} />
          <div>
            <BotonContorno href="/sobre-el-dr-martinez">Conocer su trayectoria</BotonContorno>
          </div>
        </div>
      </section>

      {/* Números */}
      {inicio.estadisticas.length > 0 && (
        <section className="border-y border-linea">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-10">
            {inicio.estadisticas.map((e) => (
              <div key={e.etiqueta} className="text-center">
                <dt className="sr-only">{e.etiqueta}</dt>
                <dd className="text-5xl font-light text-tinta sm:text-6xl">{e.numero}</dd>
                <dd className="mt-3 text-sm uppercase tracking-wide">{e.etiqueta}</dd>
              </div>
            ))}
          </dl>
          {inicio.destacado && (
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
              <p className="border-t border-linea py-12 text-center text-4xl font-light uppercase leading-tight text-azul sm:text-5xl lg:text-6xl">
                {inicio.destacado}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Notas de prensa */}
      <Notas notas={inicio.notas} />

      {/* Especialidades */}
      {esp.items.length > 0 && (
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          <div>
            <Etiqueta>Áreas de atención</Etiqueta>
            <Titulo className="mt-6">Especialidades y patologías</Titulo>
            {imagenEsp?.url && (
              <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={imgUrl(imagenEsp.url, 1200)}
                  alt={imagenEsp.alt || ""}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <div className="lg:pt-16">
            <p className="text-lg leading-relaxed">{esp.intro}</p>
            <div className="mt-8 border-t border-linea">
              {esp.items.map((e) => (
                <FilaLink key={e.nombre} href={`/especialidades#${slug(e.nombre)}`}>
                  {e.nombre}
                </FilaLink>
              ))}
            </div>
            <div className="mt-10">
              <BotonContorno href="/especialidades">Ver todas las especialidades</BotonContorno>
            </div>
          </div>
        </section>
      )}

      {/* Sobre el doctor */}
      <section className="bg-gris">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-10">
          {sobre.foto?.url && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white">
              <Image
                src={imgUrl(sobre.foto.url, 1000)}
                alt={sobre.foto.alt || c.nombre}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div>
            <Etiqueta>Trayectoria</Etiqueta>
            <Titulo className="mt-6">{sobre.titulo}</Titulo>
            <p className="mt-8 text-lg leading-relaxed sm:text-xl">{sobre.resumen}</p>
            <div className="mt-10">
              <BotonContorno href="/sobre-el-dr-martinez">Leer más</BotonContorno>
            </div>
          </div>
        </div>
      </section>

      {/* Lugares de trabajo */}
      {sobre.lugares.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <Etiqueta>Dónde atiende</Etiqueta>
          <Titulo className="mt-6">Lugares de trabajo</Titulo>
          <div className="mt-12">
            <LugaresTrabajo lugares={sobre.lugares} />
          </div>
        </section>
      )}

      {/* Preguntas frecuentes (adelanto) */}
      {faq.items.length > 0 && (
        <section className="border-t border-linea">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
            <div>
              <Etiqueta>Antes de la consulta</Etiqueta>
              <Titulo className="mt-6">Preguntas frecuentes</Titulo>
              <p className="mt-6 text-lg">{faq.intro}</p>
              <div className="mt-10">
                <BotonContorno href="/preguntas-frecuentes">Ver todas las preguntas</BotonContorno>
              </div>
            </div>
            <div className="border-t border-linea">
              {faq.items.slice(0, 4).map((p) => (
                <details key={p.pregunta} className="group border-b border-linea">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold text-tinta hover:text-azul">
                    {p.pregunta}
                    <Mas className="size-6 shrink-0 text-azul transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-6 pr-10 leading-relaxed">{p.respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Llamado a la acción */}
      <section className="bg-azul">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-3xl font-light uppercase text-white sm:text-4xl">{inicio.ctaTitulo}</h2>
            {inicio.ctaTexto && <p className="mt-3 max-w-2xl text-lg text-white/85">{inicio.ctaTexto}</p>}
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappLink(c.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-azul transition-colors hover:bg-celeste-claro"
            >
              <WhatsApp className="size-5" /> Pedir turno
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center rounded-full border border-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-azul"
            >
              Ver lugares de atención
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
