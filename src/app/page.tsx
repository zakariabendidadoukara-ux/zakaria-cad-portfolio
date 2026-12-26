import { BlueprintGrid } from "@/components/BlueprintGrid";
import { Navbar } from "@/components/Navbar";
import { PortfolioShell } from "@/components/PortfolioShell";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <BlueprintGrid />
      <Navbar />
      <main className="relative z-10 bg-transparent">
        <PortfolioShell />
        <CapabilitiesSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
