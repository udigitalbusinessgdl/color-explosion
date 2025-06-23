
import React from 'react';
import { Palette, Shield, Wrench } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      title: 'Igualado de Pintura',
      description: 'Sistema profesional de matching para resultados exactos con tecnología de espectrofotómetro',
      icon: Palette,
      color: '#f0a20e',
      bgColor: 'bg-white'
    },
    {
      title: 'Detallado Automotriz',
      description: 'Productos premium 3M para pulido, protección y acabado perfecto de vehículos',
      icon: Shield,
      color: '#fb1717',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Herramientas 3M',
      description: 'Equipos especializados y herramientas profesionales para talleres automotrices',
      icon: Wrench,
      color: '#d8be1f',
      bgColor: 'bg-white'
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nuestros <span className="explosion-gradient bg-clip-text text-transparent">Servicios</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soluciones completas para el sector automotriz
          </p>
        </div>

        <div className="space-y-0">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className={`${service.bgColor} p-8 lg:p-12 hover:shadow-md hover:-translate-y-1 transition-all duration-300`}>
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    <IconComponent 
                      className="w-8 h-8"
                      style={{ color: service.color }}
                    />
                  </div>
                  
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
