import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FeaturedCategories } from './components/FeaturedCategories';
import { ProductsSection } from './components/ProductsSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <BenefitsSection />
        <FeaturedCategories />
        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
}
