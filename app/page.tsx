import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import About from "@/components/About";
import Program from "@/components/Program";
import Agenda from "@/components/Agenda";
import { GrowthPlans } from "@/components/GrowthPlans";
import Organizations from "@/components/Organizations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Countdown />
        <About />
        <Program />
        <Agenda />
        <GrowthPlans />
        <Organizations />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
