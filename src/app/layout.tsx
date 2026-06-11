import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AVVICAN — Tu Vivienda Vacacional en Gran Canaria",
  description:
    "AVVICAN · Agencia de gestión de vivienda vacacional e inmobiliaria en Gran Canaria. Villas, apartamentos y casas seleccionadas frente al mar — la mejor manera de conocer la isla.",
  keywords: [
    "vivienda vacacional Gran Canaria",
    "alquiler vacacional",
    "Las Canteras",
    "Maspalomas",
    "apartamentos Gran Canaria",
    "inmobiliaria Canarias",
  ],
  openGraph: {
    title: "AVVICAN — Tu Vivienda Vacacional en Gran Canaria",
    description: "Villas y apartamentos seleccionados en Gran Canaria.",
    type: "website",
    locale: "es_ES",
  },
  // We provide our own ES/EN switcher — tell browsers not to auto-translate
  // (auto-translation rewrites the DOM and breaks React hydration + animations).
  other: { google: "notranslate" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      translate="no"
      className={`notranslate ${cormorant.variable} ${inter.variable} antialiased`}
    >
      <body className="grain bg-obsidian text-ivory">{children}</body>
    </html>
  );
}
