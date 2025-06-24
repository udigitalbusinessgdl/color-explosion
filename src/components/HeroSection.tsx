
import React from 'react';
import ImageCarousel from './ImageCarousel';

const HeroSection = () => {
  const whatsappNumber = "3333049075";
  const whatsappUrl = `https://wa.me/52${whatsappNumber}`;

  return (
    <section id="home" className="min-h-screen pt-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-3">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-black">
                  Distribuidores
                </span>{' '}
                <span className="text-gray-900">Color Explosion</span>
              </h1>
              <h2 className="text-xl lg:text-2xl text-gray-600 font-medium">
                para pintura automotriz
              </h2>
            </div>
            
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Especialistas en productos de pintura y detallado automotriz con más de 15 años de experiencia. 
              Calidad premium para resultados profesionales.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="btn-explosion-primary text-sm hover:scale-105 transition-transform duration-300">
                Ver Productos
              </button>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg font-medium text-gray-700 border border-gray-300 hover:border-gray-400 hover:scale-105 transition-all duration-300 text-center"
              >
                Contactar
              </a>
            </div>

            {/* Phone number with WhatsApp */}
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">Llámanos:</span>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
              >
                {whatsappNumber}
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-black">
                  500+
                </div>
                <div className="text-sm text-gray-500">Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-black">
                  15+
                </div>
                <div className="text-sm text-gray-500">Años</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-black">
                  3
                </div>
                <div className="text-sm text-gray-500">Marcas</div>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="relative">
            <ImageCarousel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
