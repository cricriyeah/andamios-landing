import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata = {
  title: "El Rey de los Andamios | Renta de Andamios para Construcción",
  description:
    "Renta de andamios de alta calidad para proyectos de construcción y obra. Servicio profesional, seguro y confiable. Contáctanos hoy.",
  keywords: "andamios, renta de andamios, construcción, obra, andamios para construcción",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${outfit.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
