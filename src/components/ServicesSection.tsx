
import React from 'react';

const ServicesSection = () => {
  const services = [
    {
      title: 'Pintura Completa',
      description: 'Renovación total del vehículo con acabados de calidad profesional',
      features: ['Preparación de superficie', 'Imprimación premium', 'Color base', 'Barniz protector'],
      color: '#f0a20e'
    },
    {
      title: 'Retoque y Reparación',
      description: 'Corrección de rayones, abolladuras y imperfecciones menores',
      features: ['Análisis de daños', 'Igualación de color', 'Aplicación precisa', 'Pulido final'],
      color: '#fb1717'
    },
    {
      title: 'Personalización',
      description: 'Diseños únicos y efectos especiales para destacar tu vehículo',
      features: ['Diseños custom', 'Efectos metálicos', 'Gráficos vinílicos', 'Acabados mate'],
      color: '#d8be1f'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Nuestros <span className="explosion-gradient bg-clip-text text-transparent">Servicios</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos servicios completos de pintura automotriz con la más alta calidad 
            y los mejores materiales del mercado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="explosion-card p-8 group">
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white font-bold text-2xl"
                style={{ backgroundColor: service.color }}
              >
                {index + 1}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div 
                      className="w-2 h-2 rounded-full mr-3"
                      style={{ backgroundColor: service.color }}
                    ></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                className="mt-8 w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: service.color }}
              >
                Más Información
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
