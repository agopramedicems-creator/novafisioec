import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/**
 * 404 Not Found Page - Nova Fisio
 */

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <section className="flex-1 flex items-center justify-center py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-6xl md:text-8xl text-[#8BC34A] mb-4">404</h1>
          <h2 className="font-display text-3xl md:text-4xl text-[#1F3A5F] mb-4">
            Página No Encontrada
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Lo sentimos, la página que buscas no existe. Pero no te preocupes, podemos ayudarte a encontrar lo que necesitas.
          </p>
          <Link href="/">
            <a className="inline-block btn-primary">
              Volver al Inicio
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
