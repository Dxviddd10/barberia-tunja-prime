import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Barbería Tunja Prime — Reserva tu cita",
  description:
    "Barbería premium en Tunja, Boyacá. Cortes clásicos y modernos, arreglo de barba. Reserva en línea en segundos.",
  keywords: ["barbería", "tunja", "boyacá", "corte de cabello", "reserva", "barbero"],
  openGraph: {
    title: "Barbería Tunja Prime",
    description: "Barbería premium en Tunja, Boyacá. Reserva tu cita en línea.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
