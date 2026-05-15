import { Link } from "wouter";
import { Activity, Users, Heart, Zap, Footprints, Bone, Zap as Zap2, Pill, MessageCircle, MapPin, Phone, Instagram } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImageCarousel from "@/components/ImageCarousel";

/**
 * Home Page - Nova Fisio
 * Página de inicio con hero section, servicios y CTA
 * Diseño: Moderno y dinámico con colores verde #8BC34A y azul #1F3A5F
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="z-10">
              <h1 className="display-font text-4xl md:text-5xl mb-6 leading-tight">
                Renueva tu Movimiento
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-100">
                Centro Integral de Fisioterapia especializado en tu recuperación y bienestar. Tratamientos personalizados con equipos especializados.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/citas">
                <a className="btn-primary bg-white text-[#8BC34A] hover:bg-gray-100 text-center">
                  Agendar Cita Hoy
                </a>
              </Link>
              <Link href="/quienes-somos">
                <a className="btn-secondary border-2 border-white bg-transparent hover:bg-white hover:text-[#1F3A5F] text-center">
                  Conoce Más
                </a>
              </Link>
              </div>
            </div>

            {/* Right Carousel */}
            <div className="hidden md:flex justify-center items-center">
              <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-2xl">
                <ImageCarousel
                  images={[
                    "https://d2xsxph8kpxj0f.cloudfront.net/310519663421552413/2ErGHzCmLCQba4D4t9mweu/fisioterapia-1-FeTZW97RBEAGzY9yTPPQuX.webp",
                    "https://d2xsxph8kpxj0f.cloudfront.net/310519663421552413/2ErGHzCmLCQba4D4t9mweu/fisioterapia-2-mWRqb7aJ2g8hrniCFFVMJ7.webp",
                    "https://d2xsxph8kpxj0f.cloudfront.net/310519663421552413/2ErGHzCmLCQba4D4t9mweu/fisioterapia-3-SHNmuTbTgEtng7uYe5Vt24.webp",
                    "https://d2xsxph8kpxj0f.cloudfront.net/310519663421552413/2ErGHzCmLCQba4D4t9mweu/fisioterapia-4-ZLbyQbuSZUopdeN92LU7CZ.webp",
                  ]}
                  autoPlay={true}
                  interval={5000}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="wave-divider-inverse absolute bottom-0 left-0 right-0"></div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 section-bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="display-font text-3xl md:text-4xl text-[#1F3A5F] mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Para tu recuperación y bienestar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="card-wellness">
              <div className="flex justify-center mb-4">
                <div className="bg-[#C8E6C9] p-4 rounded-full">
                  <Activity className="w-8 h-8 text-[#8BC34A]" />
                </div>
              </div>
              <h3 className="accent-font text-lg text-[#1F3A5F] mb-3 text-center">
                Rehabilitación Deportiva
              </h3>
              <p className="text-gray-600 text-center text-sm">
                Recuperación especializada para atletas y deportistas
              </p>
            </div>

            {/* Service 2 */}
            <div className="card-wellness">
              <div className="flex justify-center mb-4">
                <div className="bg-[#C8E6C9] p-4 rounded-full">
                  <Bone className="w-8 h-8 text-[#8BC34A]" />
                </div>
              </div>
              <h3 className="accent-font text-lg text-[#1F3A5F] mb-3 text-center">
                Rehabilitación Traumatológica
              </h3>
              <p className="text-gray-600 text-center text-sm">
                Tratamiento post-traumático y recuperación de lesiones
              </p>
            </div>

            {/* Service 3 */}
            <div className="card-wellness">
              <div className="flex justify-center mb-4">
                <div className="bg-[#C8E6C9] p-4 rounded-full">
                  <Heart className="w-8 h-8 text-[#8BC34A]" />
                </div>
              </div>
              <h3 className="accent-font text-lg text-[#1F3A5F] mb-3 text-center">
                Terapia Manual
              </h3>
              <p className="text-gray-600 text-center text-sm">
                Técnicas manuales especializadas para tu bienestar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="display-font text-3xl md:text-4xl text-[#1F3A5F] mb-4">
              Nuestros Tratamientos
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Especialidades para tu recuperación y bienestar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Treatment 1 */}
            <div className="flex items-center gap-4 p-4 bg-white border-l-4 border-[#8BC34A] rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#C8E6C9] p-3 rounded-lg flex-shrink-0">
                <Footprints className="w-6 h-6 text-[#8BC34A]" />
              </div>
              <div>
                <h3 className="accent-font text-[#1F3A5F]">Esguinces</h3>
              </div>
            </div>

            {/* Treatment 2 */}
            <div className="flex items-center gap-4 p-4 bg-white border-l-4 border-[#8BC34A] rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#C8E6C9] p-3 rounded-lg flex-shrink-0">
                <Bone className="w-6 h-6 text-[#8BC34A]" />
              </div>
              <div>
                <h3 className="accent-font text-[#1F3A5F]">Fracturas</h3>
              </div>
            </div>

            {/* Treatment 3 */}
            <div className="flex items-center gap-4 p-4 bg-white border-l-4 border-[#8BC34A] rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#C8E6C9] p-3 rounded-lg flex-shrink-0">
                <Zap2 className="w-6 h-6 text-[#8BC34A]" />
              </div>
              <div>
                <h3 className="accent-font text-[#1F3A5F]">Lumbalgia</h3>
              </div>
            </div>

            {/* Treatment 4 */}
            <div className="flex items-center gap-4 p-4 bg-white border-l-4 border-[#8BC34A] rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#C8E6C9] p-3 rounded-lg flex-shrink-0">
                <Activity className="w-6 h-6 text-[#8BC34A]" />
              </div>
              <div>
                <h3 className="accent-font text-[#1F3A5F]">Tendinopatía</h3>
              </div>
            </div>

            {/* Treatment 5 */}
            <div className="flex items-center gap-4 p-4 bg-white border-l-4 border-[#8BC34A] rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#C8E6C9] p-3 rounded-lg flex-shrink-0">
                <Pill className="w-6 h-6 text-[#8BC34A]" />
              </div>
              <div>
                <h3 className="accent-font text-[#1F3A5F]">Tratamientos pre y post quirúrgicos</h3>
              </div>
            </div>

            {/* Treatment 6 */}
            <div className="flex items-center gap-4 p-4 bg-white border-l-4 border-[#8BC34A] rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-[#C8E6C9] p-3 rounded-lg flex-shrink-0">
                <Heart className="w-6 h-6 text-[#8BC34A]" />
              </div>
              <div>
                <h3 className="accent-font text-[#1F3A5F]">Masajes de descarga relajante</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#1F3A5F] text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="display-font text-2xl md:text-3xl mb-12 text-center">
            ¿Por qué elegir Nova Fisio?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="bg-[#8BC34A] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm">Atención a domicilio</p>
            </div>
            <div className="text-center">
              <div className="bg-[#8BC34A] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm">Atención Personalizada</p>
            </div>
            <div className="text-center">
              <div className="bg-[#8BC34A] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm">Atención profesional</p>
            </div>
            <div className="text-center">
              <div className="bg-[#8BC34A] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm">Equipos especializados</p>
            </div>
            <div className="text-center">
              <div className="bg-[#8BC34A] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm">Resultados efectivos</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#8BC34A] to-[#7CB342] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="display-font text-3xl md:text-4xl mb-6">
            ¿Listo para Recuperar tu Movimiento?
          </h2>
          <p className="text-lg mb-8 text-gray-100 max-w-2xl mx-auto">
            Nuestro equipo de especialistas está listo para ayudarte en tu proceso de recuperación
          </p>
          <Link href="/citas">
            <a className="inline-block px-10 py-4 bg-white text-[#8BC34A] font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
              Agendar Cita Ahora
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
