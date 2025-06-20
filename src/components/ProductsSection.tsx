
import React from 'react';

const ProductsSection = () => {
  const products = [
    {
      name: 'Pinturas Base',
      description: 'Colores sólidos y metálicos de alta calidad',
      image: '/lovable-uploads/871a80be-f2b8-47d0-8155-99f2ff1d6213.png'
    },
    {
      name: 'Sistemas de Color',
      description: 'Soluciones completas para cualquier proyecto',
      image: '/lovable-uploads/9097ac0b-64c3-4a4c-98ed-b2adac72ad9e.png'
    },
    {
      name: 'Igualación Perfecta',
      description: 'Tecnología avanzada para matching exacto',
      image: '/lovable-uploads/082fff71-bd49-4599-9b26-cb6c7677a05e.png'
    }
  ];

  return (
    <section id="products" className="py-20 explosion-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="explosion-gradient bg-clip-text text-transparent">Productos</span> Premium
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trabajamos con las mejores marcas y productos del mercado automotriz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="explosion-card overflow-hidden group">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {product.description}
                </p>
                <button className="btn-explosion-primary w-full">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
