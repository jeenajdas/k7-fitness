import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Trainers } from "@/components/Trainers";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <WhyChooseUs />
      <Trainers />
      <Results />
      <Testimonials />
      <Pricing />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
