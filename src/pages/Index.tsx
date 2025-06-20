
import React from 'react';
import ColorParticles from '../components/ColorParticles';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import ProductsSection from '../components/ProductsSection';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <ColorParticles />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
