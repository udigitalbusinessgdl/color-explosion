
import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';

const Footer = () => {
  const whatsappNumber = "3333049075";
  const whatsappUrl = `https://wa.me/52${whatsappNumber}`;
  const address = "Av. 5 de Febrero 1085, Zapopan, Jalisco";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <footer id="contact" className="bg-gray-900 text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">
              Color Explosión
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Distribuidores oficiales AXALTA y 3M. Más de 15 años proporcionando 
              productos de calidad premium para el sector automotriz.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Contacto</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-orange-400" />
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors"
                >
                  {whatsappNumber}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-orange-400" />
                <span>info@colorexplosion.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-orange-400" />
                <a href="https://www.google.com/maps?q=Av.+5+de+Febrero+1085,+Zapopan,+Jalisco" target="_blank">
                  <span>Av. 5 de Febrero 1085, Guadalajara, Jalisco</span>
                </a>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  {address}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-orange-400" />
                <span>Lun - Vie: 8:00 - 18:00</span>
              </div>
              <div className="flex items-center space-x-3">
                <Facebook className="w-4 h-4 text-orange-400" />
                <a 
                  href="https://www.facebook.com/axaltapinturaautomotriz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Partners */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-orange-400">Marcas</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  A
                </div>
                <span className="text-sm text-gray-300">AXALTA</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  3M
                </div>
                <span className="text-sm text-gray-300">3M Company</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Color Explosión. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
