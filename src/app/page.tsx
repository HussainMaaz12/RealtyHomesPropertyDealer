import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import FeaturedProperties from "@/components/FeaturedProperties";
import AboutConsultants from "@/components/AboutConsultants";
import WhyChoose from "@/components/WhyChoose";
import InvestmentOpportunities from "@/components/InvestmentOpportunities";
import Testimonials from "@/components/Testimonials";
import PropertyJourney from "@/components/PropertyJourney";
import PremiumCTA from "@/components/PremiumCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <FeaturedProperties />
        <AboutConsultants />
        <WhyChoose />
        <InvestmentOpportunities />
        <Testimonials />
        <PropertyJourney />
        <PremiumCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
