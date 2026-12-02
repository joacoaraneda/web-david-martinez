import type { Metadata } from "next";
import { BotonContorno, CabeceraPagina } from "@/components/ui";
import { Mas } from "@/components/icons";
import { getPreguntas } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const p = await getPreguntas();
  return { title: "Preguntas frecuentes", description: p.intro };
}

export default async function PreguntasPagina() {
  const faq = await getPreguntas();

  // Datos estructurados para que Google pueda mostrar las preguntas en los resultados
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
  };

  return (
    <>
      <CabeceraPagina etiqueta="Antes de la consulta" titulo="Preguntas frecuentes" texto={faq.intro} />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="border-t border-linea">
          {faq.items.map((p, i) => (
            <details key={p.pregunta} className="group border-b border-linea" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-lg font-semibold text-tinta hover:text-azul sm:text-xl">
                {p.pregunta}
                <Mas className="size-6 shrink-0 text-azul transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-8 pr-10 text-lg leading-relaxed">{p.respuesta}</p>
            </details>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-gris p-8 sm:p-10">
          <p className="text-2xl font-light uppercase text-azul">¿No encontraste tu respuesta?</p>
          <p className="mt-3 text-lg">Escribinos y te respondemos a la brevedad.</p>
          <div className="mt-6">
            <BotonContorno href="/contacto">Hacer una consulta</BotonContorno>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
