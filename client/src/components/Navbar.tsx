import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

/**
 * Navbar Component - Nova Fisio
 * Navegación principal con logo y enlaces a secciones
 * Colores: Verde #8BC34A (primario), Azul marino #1F3A5F (secundario)
 */

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img 
                src="/manus-storage/logo-nova-fisio_7c3db5ae.png" 
                alt="Nova Fisio Logo" 
                className="h-16 w-auto"
              />
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/">
              <a className="text-[#2C3E50] font-medium hover:text-[#8BC34A] transition-colors">
                Inicio
              </a>
            </Link>
            <Link href="/quienes-somos">
              <a className="text-[#2C3E50] font-medium hover:text-[#8BC34A] transition-colors">
                Quiénes Somos
              </a>
            </Link>
            <Link href="/citas">
              <a className="btn-primary">
                Tomar Cita
              </a>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-[#1F3A5F]" />
            ) : (
              <Menu className="w-6 h-6 text-[#1F3A5F]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-[#E8E8E8]">
            <Link href="/">
              <a 
                className="block py-3 text-[#2C3E50] font-medium hover:text-[#8BC34A] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Inicio
              </a>
            </Link>
            <Link href="/quienes-somos">
              <a 
                className="block py-3 text-[#2C3E50] font-medium hover:text-[#8BC34A] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Quiénes Somos
              </a>
            </Link>
            <Link href="/citas">
              <a 
                className="block py-3 btn-primary inline-block mt-2 w-full text-center"
                onClick={() => setIsOpen(false)}
              >
                Tomar Cita
              </a>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
