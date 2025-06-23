
import React from 'react';

const ProductsSection = () => {
  const products = [
    {
      name: 'AXALTA Basecoat',
      description: 'Pintura base de la más alta calidad para acabados profesionales',
      category: 'Pintura Base',
      brand: 'AXALTA'
    },
    {
      name: '3M Perfect-It',
      description: 'Sistema completo de pulido para acabados perfectos',
      category: 'Detallado',
      brand: '3M'
    },
    {
      name: 'AXALTA Clearcoat',
      description: 'Barniz transparente de protección y brillo duradero',
      category: 'Protección',
      brand: 'AXALTA'
    },
    {
      name: '3M Scotch-Brite',
      description: 'Productos abrasivos para preparación de superficies',
      category: 'Preparación',
      brand: '3M'
    }
  ];

  const brands = [
    {
      name: 'AXALTA',
      logo: '🎨',
      description: 'Líder mundial en recubrimientos líquidos y en polvo'
    },
    {
      name: '3M',
      logo: '⚡',
      description: 'Innovación en productos de detallado automotriz'
    }
  ];

  return (
    <section id="products" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            <span className="explosion-gradient bg-clip-text text-transparent">Productos</span> Premium
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Distribuidores oficiales de las marcas más reconocidas del sector
          </p>
        </div>

        {/* Brands Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {brands.map((brand, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">{brand.logo}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{brand.name}</h3>
              <p className="text-gray-600">{brand.description}</p>
            </div>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  product.brand === 'AXALTA' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {product.brand}
                </span>
                <span className="text-xs text-gray-500">{product.category}</span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {product.name}
              </h3>
              
              <p className="text-sm text-gray-600 mb-4">
                {product.description}
              </p>
              
              <button className="w-full py-2 px-4 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors duration-300">
                Más información
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
