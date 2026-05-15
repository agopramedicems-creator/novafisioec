import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

/**
 * Footer Component - Nova Fisio
 * Pie de página con información de contacto
 */

export default function Footer() {
  return (
    <footer className="bg-[#1F3A5F] text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="display-font text-lg mb-4">Nova Fisio</h3>
            <p className="text-gray-300 text-sm">
              Renueva tu movimiento con nuestros especialistas en fisioterapia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="accent-font text-base mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-[#8BC34A] transition-colors">
                    Inicio
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/quienes-somos">
                  <a className="text-gray-300 hover:text-[#8BC34A] transition-colors">
                    Quiénes Somos
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/citas">
                  <a className="text-gray-300 hover:text-[#8BC34A] transition-colors">
                    Tomar Cita
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="accent-font text-base mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8BC34A]" />
                <span className="text-gray-300">0995459526</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8BC34A]" />
                <span className="text-gray-300">novafisio.ec</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8BC34A] mt-1" />
                <span className="text-gray-300">Sector La Planada</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="accent-font text-base mb-4">Horario</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8BC34A]" />
                <span>Lun - Vie: 8:00 - 20:00</span>
              </li>
              <li className="ml-6">Sáb: 9:00 - 14:00</li>
              <li className="ml-6">Dom: Cerrado</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#2C5282] pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; 2026 Nova Fisio. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
