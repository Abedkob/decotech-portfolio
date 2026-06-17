import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Nav from "@/sections/Nav";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Services from "@/sections/Services";
import FeaturedProjects from "@/sections/FeaturedProjects";
import ServicesDetail from "@/sections/ServicesDetail";
import Process from "@/sections/Process";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <Nav />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <FeaturedProjects />
        <ServicesDetail />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
