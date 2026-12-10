import { getActivePackages } from "@/lib/packages";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/landing/hero";
import { Benefits } from "@/components/landing/benefits";
import { LolosAsnExperience } from "@/components/lolos-asn-experience";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/layout/footer";

export default async function HomePage() {
  const { packages } = await getActivePackages();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Benefits />
        <LolosAsnExperience packages={packages} />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
