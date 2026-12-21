import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ProcessSection } from './components/ProcessSection';
import { InquiryFooter } from './components/InquiryFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF7F4] text-[#2E242B]">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <ProcessSection />
        <InquiryFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
