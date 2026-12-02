import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";
import { getConfiguracion, whatsappLink } from "@/lib/content";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const c = await getConfiguracion();
  const titulo = `${c.nombre} | ${c.especialidad}`;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: { default: titulo, template: `%s | ${c.nombre}` },
    description: c.frase || `${c.nombre}, ${c.especialidad}. Turnos y consultas.`,
    openGraph: { title: titulo, description: c.frase || undefined, locale: "es_AR", type: "website" },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const c = await getConfiguracion();
  const wa = whatsappLink(c.whatsapp);
  return (
    <html lang="es" className={`${quicksand.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <Header nombre={c.nombre} especialidad={c.especialidad} whatsapp={wa} />
        <main className="flex-1">{children}</main>
        <Footer config={c} />
        <WhatsAppFlotante href={wa} />
      </body>
    </html>
  );
}
