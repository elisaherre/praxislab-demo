import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dra. Sofía Martínez | Anestesiología",
  description:
    "Anestesióloga certificada en Mérida, Yucatán. Atención para adultos y pacientes pediátricos con enfoque en seguridad y comunicación.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Dra. Sofía Martínez | Anestesiología",
    description:
      "Anestesia general y regional para pacientes de todas las edades con enfoque seguro y personalizado.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
