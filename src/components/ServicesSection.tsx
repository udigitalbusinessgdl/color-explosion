
import React from 'react';
import { Palette, Shield, Sparkles } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      title: 'Pintura Automotriz',
      description: 'Productos premium AXALTA para acabados profesionales y duraderos',
      features: ['Basecoat de alta calidad', 'Clearcoat protector', 'Imprimaciones', 'Endurecedores'],
      icon: Palette,
      color: '#f0a20e'
    },
    {
      title: 'Productos de Detallado',
      description: 'Línea completa 3M para pulido, protección y acabado perfecto',
      features: ['Compounds de pulido', 'Ceras protectoras', 'Microfibras', 'Herramientas especializadas'],
      icon: Shield,
      color: '#fb1717'
    },
    {
      title: 'Igualación de Color',
      description: 'Sistema profesional de matching para resultados exactos',
      features: ['Tecnología de espectrofotómetro', 'Base de datos actualizada', 'Fórmulas precisas', 'Soporte técnico'],
      icon: Sparkles,
      color: '#d8be1f'
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nuestros <span className="explosion-gradient bg-clip-text text-transparent">Servicios</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Distribución de productos premium para el sector automotriz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 group">
                <div 
                  className="w-12 h-12 rounded-lg mb-6 flex items-center justify-center"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <IconComponent 
                    className="w-6 h-6"
                    style={{ color: service.color }}
                  />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <div 
                        className="w-1.5 h-1.5 rounded-full mr-3"
                        style={{ backgroundColor: service.color }}
                      ></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
