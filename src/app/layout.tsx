import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TechnicalPreloader } from "@/components/TechnicalPreloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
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
    "Trilingual (EN / FR / DE) Swiss industrial mechanical engineering portfolio featuring a live 3D 6-DOF robot arm & planetary gear assembly, SolidWorks 2026 dossiers, sheet metal DFM, and ISO 128 drawings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} bg-[#08090C]`}
    >
      <body className="min-h-screen bg-[#08090C] font-sans text-[#F5F5F5] antialiased selection:bg-[#D4824E]/30 selection:text-[#F5F5F5]">
        <LanguageProvider>
          <SmoothScrollProvider>
            <TechnicalPreloader />
            {children}
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
