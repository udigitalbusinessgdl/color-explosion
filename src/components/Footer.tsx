
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold explosion-gradient bg-clip-text text-transparent">
              Color Explosion
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Expertos en pintura automotriz con más de 15 años de experiencia. 
              Transformamos tu vehículo con calidad y profesionalismo.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Servicios</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Pintura Completa</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Retoque y Reparación</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Personalización</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Igualación de Color</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Contacto</h4>
            <div className="space-y-2 text-gray-300">
              <p>📍 Dirección del Taller</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@colorexplosion.com</p>
              <p>🕒 Lun - Vie: 8:00 - 18:00</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Síguenos</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                📷
              </a>
              <a href="#" className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center hover:bg-yellow-600 transition-colors">
                📱
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Color Explosion. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
