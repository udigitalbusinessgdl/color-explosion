
import React from 'react';

const ProductsInfoSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4">
            Conoce Nuestros Productos
          </h2>
        </div>
        
        <div className="text-center">
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Conoce nuestras pinturas para el sector automotriz, línea de estética automotriz 3M, complementos para el laminero, complementos para el pintor y complementos para detallado automotriz.
          </p>
          <p className="text-lg font-semibold text-gray-900">
            Somos distribuidores oficiales de Axalta.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductsInfoSection;
