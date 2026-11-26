import type { Metadata, Viewport } from "next";
import { Archivo, Geist } from "next/font/google";
import "./globals.css";

const display = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const sans = Geist({
  variable: "--font-sans-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Revisione auto e moto a Gallarate | Aspesi Car Service",
  description:
    "Centro revisioni autorizzato DEKRA e officina multimarca a Gallarate dal 1999. Revisione € 79 senza appuntamento, anche il sabato mattina.",
  // Anteprima per il titolare: non indicizzare.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Aspesi Car Service · Revisioni e officina a Gallarate",
    description: "Revisione auto e moto senza appuntamento, centro DEKRA. Officina dal 1999.",
    locale: "it_IT",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07090b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
