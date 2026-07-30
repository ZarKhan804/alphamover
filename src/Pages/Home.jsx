import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import WhyChooseUs from "../Components/WhyChooseUs";
import ServiceCard from "../Components/ServiceCard";
import FeatureSection from "../Components/FeatureSection";
import Process from "../Components/Process";
import Stats from "../Components/Stats";
import Testimonials from "../Components/Testimonials";
import FAQ from "../Components/FAQ";
import GallerySection from "../Components/GallerySection";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";
import Footer from "../Components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <ServiceCard />
      <FeatureSection />
      <Process />
      <Stats />
      <Testimonials />
      <FAQ />
      <GallerySection />
      <ContactForm />
      <CTA />
      <WhatsAppButton />
      <ScrollToTop />
      <Footer />
    </>
  );
}

export default Home;