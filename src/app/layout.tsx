import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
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
    "Trilingual (EN / FR / DE) kinetic mechanical engineering portfolio featuring a live 3D 6-DOF robot arm & planetary gear assembly, Light/Dark drafting studio polarity, SolidWorks 2026 dossiers, sheet metal DFM, and ISO 128 drawings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} bg-[var(--bg)]`}
    >
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] antialiased selection:bg-[#FF4F17]/25 selection:text-[var(--ink)]">
        <ThemeProvider>
          <LanguageProvider>
            <SmoothScrollProvider>
              <TechnicalPreloader />
              {children}
            </SmoothScrollProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
