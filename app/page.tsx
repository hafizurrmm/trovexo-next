import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Faq, Pricing, Process, Services, Solutions, Stack, Values, Why } from "@/components/Sections";
import Footer, { Contact } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Values />
        <Services />
        <Solutions />
        <Process />
        <Pricing />
        <Why />
        <Stack />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
