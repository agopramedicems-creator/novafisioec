import { Link } from "wouter";
import { Award, Users, Target, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/**
 * Quiénes Somos Page - Nova Fisio
 * Página informativa sobre la clínica, misión, visión y equipo
 */

export default function QuienesSomos() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-r from-[#1F3A5F] to-[#2C5282] text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl mb-4">Quiénes Somos</h1>
          <p className="text-xl text-gray-200">
            Descubre la historia y valores de Nova Fisio
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-[#1F3A5F] mb-6">
                Nuestra Historia
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Nova Fisio fue fundada con la misión de revolucionar la atención en fisioterapia. Desde nuestros inicios, hemos trabajado incansablemente para proporcionar tratamientos de calidad superior que realmente transformen la vida de nuestros pacientes.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Con más de 15 años de experiencia en el sector, nuestro equipo multidisciplinario ha ayudado a miles de personas a recuperar su movimiento y mejorar su calidad de vida. Cada día nos motiva el compromiso de nuestros pacientes y los resultados que logramos juntos.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Creemos que la recuperación es un proceso personalizado, y por eso adaptamos cada tratamiento a las necesidades específicas de cada persona.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#8BC34A] to-[#7CB342] rounded-lg p-8 text-white">
                <div className="space-y-6">
                  <div>
                    <div className="text-4xl font-display mb-2">15+</div>
                    <p className="text-lg">Años de Experiencia</p>
                  </div>
                  <div>
                    <div className="text-4xl font-display mb-2">5000+</div>
                    <p className="text-lg">Pacientes Satisfechos</p>
                  </div>
                  <div>
                    <div className="text-4xl font-display mb-2">20+</div>
                    <p className="text-lg">Especialistas Certificados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-[#F9F9F9] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="card-wellness">
              <div className="flex justify-center mb-4">
                <div className="bg-[#C8E6C9] p-4 rounded-full">
                  <Target className="w-8 h-8 text-[#8BC34A]" />
                </div>
              </div>
              <h3 className="font-display text-xl text-[#1F3A5F] mb-4 text-center">
                Nuestra Misión
              </h3>
              <p className="text-gray-600 text-center">
                Proporcionar tratamientos de fisioterapia de excelencia que permitan a nuestros pacientes recuperar su movimiento y mejorar su calidad de vida.
              </p>
            </div>

            {/* Vision */}
            <div className="card-wellness">
              <div className="flex justify-center mb-4">
                <div className="bg-[#C8E6C9] p-4 rounded-full">
                  <Heart className="w-8 h-8 text-[#8BC34A]" />
                </div>
              </div>
              <h3 className="font-display text-xl text-[#1F3A5F] mb-4 text-center">
                Nuestra Visión
              </h3>
              <p className="text-gray-600 text-center">
                Ser la clínica de referencia en fisioterapia, reconocida por nuestra innovación, profesionalismo y compromiso con la salud integral de nuestros pacientes.
              </p>
            </div>

            {/* Values */}
            <div className="card-wellness">
              <div className="flex justify-center mb-4">
                <div className="bg-[#C8E6C9] p-4 rounded-full">
                  <Award className="w-8 h-8 text-[#8BC34A]" />
                </div>
              </div>
              <h3 className="font-display text-xl text-[#1F3A5F] mb-4 text-center">
                Nuestros Valores
              </h3>
              <p className="text-gray-600 text-center">
                Excelencia, empatía, profesionalismo y compromiso con la recuperación integral de cada paciente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl text-[#1F3A5F] mb-4">
              Nuestro Equipo
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Profesionales altamente capacitados y comprometidos con tu recuperación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Team Member 1 */}
            <div className="card-wellness text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#8BC34A] to-[#7CB342] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-accent text-lg text-[#1F3A5F] mb-2">
                Dr. Carlos López
              </h3>
              <p className="text-[#8BC34A] text-sm font-accent mb-2">
                Fisioterapeuta Principal
              </p>
              <p className="text-gray-600 text-sm">
                Especialista en rehabilitación deportiva con 12 años de experiencia
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="card-wellness text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#8BC34A] to-[#7CB342] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-accent text-lg text-[#1F3A5F] mb-2">
                Dra. María García
              </h3>
              <p className="text-[#8BC34A] text-sm font-accent mb-2">
                Fisioterapeuta Especialista
              </p>
              <p className="text-gray-600 text-sm">
                Experta en terapias manuales y tratamiento del dolor
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="card-wellness text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#8BC34A] to-[#7CB342] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-accent text-lg text-[#1F3A5F] mb-2">
                Juan Martínez
              </h3>
              <p className="text-[#8BC34A] text-sm font-accent mb-2">
                Terapeuta Ocupacional
              </p>
              <p className="text-gray-600 text-sm">
                Especialista en rehabilitación funcional y adaptación
              </p>
            </div>

            {/* Team Member 4 */}
            <div className="card-wellness text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#8BC34A] to-[#7CB342] rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-accent text-lg text-[#1F3A5F] mb-2">
                Sofía Rodríguez
              </h3>
              <p className="text-[#8BC34A] text-sm font-accent mb-2">
                Fisioterapeuta
              </p>
              <p className="text-gray-600 text-sm">
                Especialista en fisioterapia pediátrica y geriátrica
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#8BC34A] to-[#7CB342] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-6">
            Conoce a Nuestro Equipo en Persona
          </h2>
          <p className="text-lg mb-8 text-gray-100 max-w-2xl mx-auto">
            Agendar una consulta inicial es el primer paso hacia tu recuperación
          </p>
          <Link href="/citas">
            <a className="inline-block px-10 py-4 bg-white text-[#8BC34A] font-accent rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
              Agendar Consulta
            </a>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
