import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Padrão das rotas do Next (hoje só o /portfolio, que sobrescreve título, descrição e canonical).
const siteTitle = "Igor de Castro · Desenvolvedor Full Stack Pleno";
const siteDescription =
  "Portfólio e currículo de Igor de Castro: Desenvolvedor Full Stack Pleno (Java, Spring Boot, Angular, React) e cofundador da Kyber.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  keywords: ["Igor de Castro", "desenvolvedor full stack", "Java", "Spring Boot", "Angular", "React", "Next.js", "Goiânia", "currículo"],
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
    locale: "pt_BR",
    siteName: "Igor de Castro",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: siteTitle, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070908",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
