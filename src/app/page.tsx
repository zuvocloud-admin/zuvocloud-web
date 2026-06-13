import { Navbar } from "@/components/Navbar";
import { GridBackground } from "@/components/GridBackground";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Technologies } from "@/components/sections/Technologies";
import { Solutions } from "@/components/sections/Solutions";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { AboutUs } from "@/components/sections/AboutUs";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col w-full text-zinc-100 selection:bg-emerald-500/20 selection:text-white">
      {/* Premium background grid with cursor spotlight glow */}
      <GridBackground />

      {/* Floating glassmorphic navigation bar */}
      <Navbar />

      {/* Main Landing Sections */}
      <main className="flex-1 w-full">
        {/* Hero Section */}
        <Hero />

        {/* Services Section */}
        <Services />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Technologies Stack Grid with filters */}
        <Technologies />

        {/* Custom Licensed Solutions */}
        <Solutions />

        {/* Interactive Case Studies Portfolio */}
        <CaseStudies />

        {/* Client Reviews Carousel/Grid */}
        <Testimonials />

        {/* Visual 4-Step Process Timeline */}
        <Process />

        {/* Storytelling & Roots description */}
        <AboutUs />

        {/* Interactive Contact Lead Capture Form */}
        <Contact />
      </main>

      {/* Brand Navigation Footer */}
      <Footer />
    </div>
  );
}
