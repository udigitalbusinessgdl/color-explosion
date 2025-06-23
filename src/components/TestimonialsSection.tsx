
import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "Color Explosion siempre tiene los productos AXALTA que necesitamos. Su servicio es excepcional y la calidad incomparable.",
      author: "Taller Premium Auto",
      role: "Cliente desde 2018"
    },
    {
      text: "La igualación de colores es perfecta. Trabajamos con ellos desde hace años y nunca nos han fallado en entregas.",
      author: "AutoDetailing Pro", 
      role: "Partner comercial"
    },
    {
      text: "Los productos 3M que distribuyen son de primera calidad. Resultados profesionales garantizados en cada proyecto.",
      author: "Carrocería Central",
      role: "Cliente mayorista"
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            <span className="explosion-gradient bg-clip-text text-transparent">Testimonios</span> de Clientes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            La confianza de nuestros clientes nos respalda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="mb-4">
                <div className="text-3xl text-orange-400 mb-3">"</div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {testimonial.text}
                </p>
              </div>
              <div>
                <div className="font-semibold text-gray-900">{testimonial.author}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Partners Logos */}
        <div className="border-t border-gray-200 pt-12">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nuestros Partners</h3>
            <p className="text-gray-600">Distribuidores oficiales de las mejores marcas</p>
          </div>
          <div className="flex justify-center items-center space-x-16">
            <div className="text-center group">
              <div className="w-24 h-24 bg-red-500 rounded-xl flex items-center justify-center text-white text-3xl font-bold mb-3 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                A
              </div>
              <div className="text-lg font-semibold text-gray-700">AXALTA</div>
            </div>
            <div className="text-center group">
              <div className="w-24 h-24 bg-red-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-3 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                3M
              </div>
              <div className="text-lg font-semibold text-gray-700">3M Company</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
