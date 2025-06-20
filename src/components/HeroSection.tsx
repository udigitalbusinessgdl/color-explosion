
import React from 'react';
import ImageCarousel from './ImageCarousel';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen pt-16 explosion-gradient-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                <span className="explosion-gradient bg-clip-text text-transparent">
                  Color
                </span>{' '}
                <span className="text-gray-900">Explosion</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl text-gray-700 font-medium">
                Expertos en Pintura Automotriz
              </h2>
            </div>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Transformamos tu vehículo con los mejores productos de pintura automotriz. 
              Calidad premium, colores vibrantes y acabados perfectos que destacan en cada detalle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-explosion-primary">
                Ver Nuestros Servicios
              </button>
              <button className="btn-explosion-secondary">
                Galería de Trabajos
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold explosion-gradient bg-clip-text text-transparent">
                  500+
                </div>
                <div className="text-gray-600">Vehículos Pintados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold explosion-gradient bg-clip-text text-transparent">
                  15+
                </div>
                <div className="text-gray-600">Años de Experiencia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold explosion-gradient bg-clip-text text-transparent">
                  100%
                </div>
                <div className="text-gray-600">Satisfacción</div>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="relative">
            <ImageCarousel />
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full color-particle glow-effect"
                 style={{ backgroundColor: '#f0a20e' }}></div>
            <div className="absolute -bottom-8 -left-8 w-16 h-16 rounded-full color-particle"
                 style={{ backgroundColor: '#fb1717', animationDelay: '2s' }}></div>
            <div className="absolute top-1/2 -right-8 w-12 h-12 rounded-full color-particle"
                 style={{ backgroundColor: '#d8be1f', animationDelay: '4s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
