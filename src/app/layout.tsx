import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Joseph Mori — Senior Backend Developer",
  description:
    "Desarrollador de software Senior con enfoque en backend, APIs, microservicios y plataformas de alta demanda. Python, Node.js, C#, AWS, Docker.",
  keywords: ["backend developer", "fullstack", "Python", "Node.js", "Peru", "Joseph Mori"],
  openGraph: {
    title: "Joseph Mori — Senior Backend Developer",
    description: "APIs, microservicios y plataformas de alta demanda.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
