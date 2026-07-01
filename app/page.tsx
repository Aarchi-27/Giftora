import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import WhyChoose from "./components/WhyChoose";
import BestSeller from "./components/BestSeller";
import CategorySection from "./components/CategorySection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <CategorySection />
      <WhyChoose /> 
      <BestSeller />
      <Reviews />
      <Gallery />
      <Footer />
    </main>
  );
}