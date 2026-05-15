import { useState } from "react";
import { Calendar, Clock, User, Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

/**
 * Citas Page - Nova Fisio
 * Formulario para agendar citas
 */

export default function Citas() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    fecha: "",
    hora: "",
    servicio: "fisioterapia-general",
    mensaje: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.email || !formData.telefono || !formData.fecha || !formData.hora) {
      toast.error("Por favor completa todos los campos requeridos");
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simular envío del formulario
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      toast.success("Cita agendada exitosamente. Te contactaremos pronto para confirmar.");
      
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        fecha: "",
        hora: "",
        servicio: "fisioterapia-general",
        mensaje: "",
      });
    } catch (error) {
      toast.error("Hubo un error al agendar la cita. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-r from-[#1F3A5F] to-[#2C5282] text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl mb-4">Agendar Cita</h1>
          <p className="text-xl text-gray-200">
            Completa el formulario y nos pondremos en contacto para confirmar tu cita
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="card-wellness">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nombre */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Nombre Completo *
                    </label>
                    <div className="flex items-center border border-[#E8E8E8] rounded-lg px-4 py-3 focus-within:border-[#8BC34A]">
                      <User className="w-5 h-5 text-[#8BC34A] mr-3" />
                      <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        className="flex-1 outline-none bg-transparent text-[#2C3E50]"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Correo Electrónico *
                    </label>
                    <div className="flex items-center border border-[#E8E8E8] rounded-lg px-4 py-3 focus-within:border-[#8BC34A]">
                      <Mail className="w-5 h-5 text-[#8BC34A] mr-3" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        className="flex-1 outline-none bg-transparent text-[#2C3E50]"
                        required
                      />
                    </div>
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Teléfono *
                    </label>
                    <div className="flex items-center border border-[#E8E8E8] rounded-lg px-4 py-3 focus-within:border-[#8BC34A]">
                      <Phone className="w-5 h-5 text-[#8BC34A] mr-3" />
                      <input
                        type="tel"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        placeholder="+34 123 456 789"
                        className="flex-1 outline-none bg-transparent text-[#2C3E50]"
                        required
                      />
                    </div>
                  </div>

                  {/* Servicio */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Servicio Requerido *
                    </label>
                    <select
                      name="servicio"
                      value={formData.servicio}
                      onChange={handleChange}
                      className="w-full border border-[#E8E8E8] rounded-lg px-4 py-3 text-[#2C3E50] focus:outline-none focus:border-[#8BC34A] bg-white"
                      required
                    >
                      <option value="fisioterapia-general">Fisioterapia General</option>
                      <option value="rehabilitacion">Rehabilitación</option>
                      <option value="terapias-avanzadas">Terapias Avanzadas</option>
                      <option value="asesoramiento">Asesoramiento</option>
                    </select>
                  </div>

                  {/* Fecha */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Fecha Preferida *
                    </label>
                    <div className="flex items-center border border-[#E8E8E8] rounded-lg px-4 py-3 focus-within:border-[#8BC34A]">
                      <Calendar className="w-5 h-5 text-[#8BC34A] mr-3" />
                      <input
                        type="date"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleChange}
                        className="flex-1 outline-none bg-transparent text-[#2C3E50]"
                        required
                      />
                    </div>
                  </div>

                  {/* Hora */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Hora Preferida *
                    </label>
                    <div className="flex items-center border border-[#E8E8E8] rounded-lg px-4 py-3 focus-within:border-[#8BC34A]">
                      <Clock className="w-5 h-5 text-[#8BC34A] mr-3" />
                      <input
                        type="time"
                        name="hora"
                        value={formData.hora}
                        onChange={handleChange}
                        className="flex-1 outline-none bg-transparent text-[#2C3E50]"
                        required
                      />
                    </div>
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label className="block text-sm font-accent text-[#1F3A5F] mb-2">
                      Mensaje Adicional
                    </label>
                    <textarea
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Cuéntanos más sobre tu situación..."
                      rows={4}
                      className="w-full border border-[#E8E8E8] rounded-lg px-4 py-3 text-[#2C3E50] focus:outline-none focus:border-[#8BC34A] bg-white resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary bg-[#8BC34A] text-white py-3 font-accent text-base"
                  >
                    {isSubmitting ? "Agendando..." : "Agendar Cita"}
                  </Button>
                </form>
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="card-wellness">
                <h3 className="font-display text-lg text-[#1F3A5F] mb-4">Contacto Directo</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#8BC34A] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-accent text-[#1F3A5F]">Teléfono</p>
                      <p className="text-gray-600">(+34) 123 456 789</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#8BC34A] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-accent text-[#1F3A5F]">Email</p>
                      <p className="text-gray-600">citas@novafisio.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="card-wellness">
                <h3 className="font-display text-lg text-[#1F3A5F] mb-4">Horario de Atención</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-accent text-[#1F3A5F]">Lunes - Viernes:</span> 8:00 - 20:00</p>
                  <p><span className="font-accent text-[#1F3A5F]">Sábado:</span> 9:00 - 14:00</p>
                  <p><span className="font-accent text-[#1F3A5F]">Domingo:</span> Cerrado</p>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-[#C8E6C9] rounded-lg p-6">
                <h4 className="font-accent text-[#1F3A5F] mb-3">¿Necesitas Ayuda?</h4>
                <p className="text-sm text-[#1F3A5F]">
                  Si tienes dudas sobre nuestros servicios, no dudes en contactarnos directamente. Nuestro equipo está disponible para ayudarte.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
