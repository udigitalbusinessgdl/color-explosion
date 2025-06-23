
import React from 'react';

const PartnersSection = () => {
  const testimonials = [
    {
      text: "Color Explosion siempre tiene los productos AXALTA que necesitamos. Su servicio es excepcional.",
      author: "Taller Premium Auto",
      role: "Cliente desde 2018"
    },
    {
      text: "La calidad de los productos 3M que distribuyen es incomparable. Resultados profesionales garantizados.",
      author: "AutoDetailing Pro",
      role: "Partner comercial"
    },
    {
      text: "15 años trabajando con ellos y nunca nos han fallado. Confianza total en sus productos.",
      author: "Carrocería Central",
      role: "Cliente mayorista"
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nuestros <span className="explosion-gradient bg-clip-text text-transparent">Partners</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            La confianza de nuestros clientes nos respalda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="mb-4">
                <div className="text-2xl text-orange-400 mb-2">"</div>
                <p className="text-gray-700 italic leading-relaxed">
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

        {/* Official Partners */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Distribuidores Oficiales</h3>
          </div>
          <div className="flex justify-center items-center space-x-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-2">
                A
              </div>
              <div className="text-sm font-medium text-gray-700">AXALTA</div>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-red-600 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-2">
                3M
              </div>
              <div className="text-sm font-medium text-gray-700">3M Company</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
