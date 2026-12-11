import type { Metadata } from "next";
import Image from "next/image";
import { Formacion, LugaresTrabajo, Matriculas } from "@/components/Credenciales";
import { CarruselCertificados } from "@/components/CarruselCertificados";
import { BotonContorno, Etiqueta, Parrafos, Titulo } from "@/components/ui";
import { getConfiguracion, getSobreMi } from "@/lib/content";
import { imgUrl, youtubeEmbed } from "@/lib/sanity";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSobreMi();
  return { title: s.titulo, description: s.resumen };
}

export default async function SobreMiPagina() {
  const [c, s] = await Promise.all([getConfiguracion(), getSobreMi()]);
  const video = youtubeEmbed(s.video);

  return (
    <>
      {/* Presentación con foto */}
      <section className="bg-gris">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr] lg:gap-20 lg:px-10 lg:py-24">
          <div>
            <Etiqueta>{c.especialidad}</Etiqueta>
            <Titulo as="h1" className="mt-6">
              {s.titulo}
            </Titulo>
            <p className="mt-8 text-lg leading-relaxed sm:text-xl">{s.resumen}</p>
            <div className="mt-8">
              <Matriculas matriculas={c.matriculas} />
            </div>
          </div>
          {s.foto?.url && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white">
              <Image
                src={imgUrl(s.foto.url, 1000)}
                alt={s.foto.alt || c.nombre}
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Biografía + formación */}
      <section className="mx-auto grid max-w-7xl gap-16 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <h2 className="text-3xl font-light uppercase text-azul sm:text-4xl">Trayectoria</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            <Parrafos texto={s.biografia} />
          </div>
          {s.fotoTrayectoria?.url && (
            <div className="relative mt-12 aspect-[4/5] max-w-md overflow-hidden rounded-2xl bg-gris">
              <Image
                src={imgUrl(s.fotoTrayectoria.url, 1000)}
                alt={s.fotoTrayectoria.alt || c.nombre}
                fill
                sizes="(min-width: 1024px) 28rem, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          )}
        </div>
        {s.formacion.length > 0 && (
          <div>
            <h2 className="text-3xl font-light uppercase text-azul sm:text-4xl">Formación</h2>
            <div className="mt-10 pl-4">
              <Formacion items={s.formacion} />
            </div>
          </div>
        )}
      </section>

      {/* Video */}
      {video && (
        <section className="bg-azul-oscuro">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-10">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              <iframe
                src={video}
                title={`Video de ${c.nombre}`}
                className="absolute inset-0 size-full"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </section>
      )}

      {/* Congresos como disertante */}
      {s.congresos.length > 0 && (
        <section className="border-t border-linea">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <Etiqueta>Docencia</Etiqueta>
          <Titulo className="mt-6">Congresos como disertante</Titulo>
          <ul className="mt-12 border-t border-linea">
            {s.congresos.map((cg) => (
              <li
                key={`${cg.anio}-${cg.evento}`}
                className="grid gap-2 border-b border-linea py-7 md:grid-cols-[8rem_1fr] md:gap-10"
              >
                <p className="text-2xl font-light text-azul">{cg.anio}</p>
                <div>
                  <p className="text-lg font-semibold leading-snug text-tinta">{cg.evento}</p>
                  {cg.lugar && <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-azul">{cg.lugar}</p>}
                  {cg.detalle && <p className="mt-3 leading-relaxed">{cg.detalle}</p>}
                </div>
              </li>
            ))}
          </ul>
          </div>
        </section>
      )}

      {/* Certificaciones */}
      {s.certificados.length > 0 && (
        <section className="bg-gris">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <Etiqueta>Credenciales</Etiqueta>
            <Titulo className="mt-6">Certificaciones y títulos</Titulo>
            <div className="mt-12">
              <CarruselCertificados certificados={s.certificados} />
            </div>
          </div>
        </section>
      )}

      {/* Lugares de trabajo */}
      {s.lugares.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <Etiqueta>Dónde atiende</Etiqueta>
          <Titulo className="mt-6">Lugares de trabajo</Titulo>
          <div className="mt-12">
            <LugaresTrabajo lugares={s.lugares} />
          </div>
        </section>
      )}

      {/* Sociedades */}
      {s.sociedades.length > 0 && (
        <section className="border-t border-linea">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-10">
            <h2 className="text-3xl font-light uppercase text-azul sm:text-4xl">Sociedades científicas</h2>
            <ul className="border-t border-linea">
              {s.sociedades.map((soc) => (
                <li key={soc} className="border-b border-linea py-4 text-[15px] font-semibold uppercase tracking-wide text-tinta">
                  {soc}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-azul">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-10">
          <p className="text-2xl font-light uppercase text-white sm:text-3xl">¿Querés hacer una consulta?</p>
          <BotonContorno href="/contacto" claro>
            Contacto y turnos
          </BotonContorno>
        </div>
      </section>
    </>
  );
}
