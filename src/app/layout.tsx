import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zakaria Bendida Doukara — Mechanical Design & SolidWorks CAD Portfolio",
  description:
    "Trilingual (EN / FR / DE) cinema-grade dark matte CAD portfolio featuring an interactive 3D 6-DOF robot arm & planetary gear assembly, SolidWorks 2026 dossiers, native STL meshes, sheet metal DFM, and ISO 128 drawings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-[#080808]`}
    >
      <body className="min-h-screen bg-[#080808] font-sans text-[#F5F5F5] antialiased selection:bg-[#D4824E]/30 selection:text-[#F5F5F5]">
        <LanguageProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
