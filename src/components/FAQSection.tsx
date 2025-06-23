
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "¿Qué marcas distribuyen?",
      answer: "Somos distribuidores oficiales de AXALTA y 3M. Contamos con toda la línea de productos de pintura automotriz, clearcoats, basecoats y productos de detallado profesional."
    },
    {
      question: "¿Realizan igualación de colores?",
      answer: "Sí, contamos con tecnología de espectrofotómetro para igualación exacta de colores. Nuestro sistema permite matching preciso con la base de datos más actualizada del mercado."
    },
    {
      question: "¿Hacen entregas a domicilio?",
      answer: "Sí, realizamos entregas en el área metropolitana de Guadalajara. Para pedidos mayores también coordinamos envíos a otras ciudades de la República Mexicana."
    },
    {
      question: "¿Ofrecen capacitación técnica?",
      answer: "Ofrecemos asesoría técnica especializada y capacitación en el uso correcto de productos AXALTA y 3M. Nuestro equipo tiene más de 15 años de experiencia en el sector."
    },
    {
      question: "¿Cuál es el tiempo de entrega?",
      answer: "Para productos en stock, la entrega es el mismo día o máximo 24 horas. Para productos especiales o igualaciones de color, el tiempo es de 2-3 días hábiles."
    },
    {
      question: "¿Manejan precios especiales para talleres?",
      answer: "Sí, tenemos precios preferenciales para talleres registrados y compradores frecuentes. Contactanos para conocer nuestro programa de descuentos por volumen."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Preguntas <span className="explosion-gradient bg-clip-text text-transparent">Frecuentes</span>
          </h2>
          <p className="text-lg text-gray-600">
            Resolvemos tus dudas más comunes
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
