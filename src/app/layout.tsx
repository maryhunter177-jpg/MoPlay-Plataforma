import type { Metadata } from "next";
import { Inter } from "next/font/google";
// A LINHA ABAIXO É A QUE FAZ O DESIGN APARECER. NÃO PODE FALTAR.
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MoPlay Arena",
  description: "Where skill meets reward",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Aplicamos a fonte e a cor de fundo base aqui no body */}
      <body className={`${inter.className} bg-moplay-bg text-white`}>{children}</body>
    </html>
  );
}