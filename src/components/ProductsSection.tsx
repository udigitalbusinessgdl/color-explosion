
import React from 'react';

const ProductsSection = () => {
  const featuredProducts = [
    {
      name: 'AXALTA Basecoat',
      description: 'Pintura acrílica automotriz de alta calidad para acabados profesionales',
      category: 'Pintura Base',
      brand: 'AXALTA',
      image: '/lovable-uploads/83fa86be-6d04-490d-8701-76f15fb187ad.png'
    },
    {
      name: '3M Perfect-It',
      description: 'Sistema completo de pulido para acabados perfectos y duraderos',
      category: 'Detallado',
      brand: '3M',
      image: '/lovable-uploads/6d59323b-609c-4e68-95a2-227071b72489.png'
    },
    {
      name: 'Igualación de Color',
      description: 'Servicio profesional de matching de colores con tecnología avanzada',
      category: 'Servicios',
      brand: 'Color Explosion',
      image: '/lovable-uploads/42cdab33-b241-44f0-b458-85fa4af99e14.png'
    }
  ];

  return (
    <section id="products" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            <span className="explosion-gradient bg-clip-text text-transparent">Productos</span> Destacados
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lo mejor de AXALTA y 3M para el sector automotriz
          </p>
        </div>

        {/* Featured Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {featuredProducts.map((product, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-video overflow-hidden">
                <img
                  src={product.image}
                  alt={product.description}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    product.brand === 'AXALTA' 
                      ? 'bg-red-100 text-red-700' 
                      : product.brand === '3M'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {product.brand}
                  </span>
                  <span className="text-xs text-gray-500">{product.category}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                <button className="w-full py-2 px-4 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 hover:scale-105 transition-all duration-300">
                  Ver más
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Brands Section */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-xl p-6 text-center hover:bg-gray-100 transition-colors duration-300">
            <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
              A
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">AXALTA</h3>
            <p className="text-gray-600">Líder mundial en recubrimientos líquidos y en polvo</p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 text-center hover:bg-gray-100 transition-colors duration-300">
            <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4 mx-auto">
              3M
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">3M</h3>
            <p className="text-gray-600">Innovación en productos de detallado automotriz</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
