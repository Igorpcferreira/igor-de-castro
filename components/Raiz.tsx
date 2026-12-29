import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
import { SITE_URL } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Só aparece em linhas pequenas lá embaixo: não disputa a primeira tela com a foto e os títulos.
const jetBrainsMono = JetBrains_Mono({
  preload: false,
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Letra dos títulos do /portfolio: uma fonte só, com o eixo de largura (wdth) para ir do estreito ao expandido.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Padrão das rotas do Next (o /portfolio nos dois idiomas, que põe canonical e imagem).
export const base = (idioma: Idioma): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: textos[idioma].titulo,
  description: textos[idioma].descricao,
  keywords: ["Igor de Castro", "desenvolvedor full stack", "Java", "Spring Boot", "Angular", "React", "Next.js", "Goiânia", "currículo", "resume"],
  authors: [{ name: "Igor de Castro", url: SITE_URL }],
  creator: "Igor de Castro",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: textos[idioma].og,
    siteName: "Igor de Castro",
  },
  robots: { index: true, follow: true },
});

export const visor: Viewport = {
  themeColor: "#070908",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function Raiz({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return (
    <html lang={textos[idioma].html} className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
