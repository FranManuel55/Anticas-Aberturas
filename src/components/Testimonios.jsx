import { motion } from 'framer-motion'
import { Star, Quote, MapPin } from 'lucide-react'

const testimonios = [
  {
    id: 1, nombre: 'Carlos Mendoza', ubicacion: 'Godoy Cruz', rating: 5,
    texto: 'Excelente trabajo en la instalación de ventanas en mi casa. El equipo fue muy profesional y dejó todo impecable. La calidad del aluminio es notable.',
    fecha: 'Hace 2 semanas'
  },
  {
    id: 2, nombre: 'María Fernández', ubicacion: 'Maipú', rating: 5,
    texto: 'Contraté a Anticas para las aberturas del local comercial. El resultado superó mis expectativas. Los precios son muy competitivos y el plazo de entrega fue respetado.',
    fecha: 'Hace 1 mes'
  },
  {
    id: 3, nombre: 'Roberto Gómez', ubicacion: 'Las Heras', rating: 5,
    texto: 'Muy conforme con el trabajo realizado. La puerta de entrada que me hicieron quedó perfecta. El asesoramiento técnico fue excelente.',
    fecha: 'Hace 3 semanas'
  },
  {
    id: 4, nombre: 'Ana Martínez', ubicacion: 'Luján de Cuyo', rating: 5,
    texto: 'El servicio de medición a domicilio fue muy cómodo. Tomaron las medidas con precisión y el resultado final fue exactamente lo que esperaba.',
    fecha: 'Hace 1 semana'
  },
  {
    id: 5, nombre: 'Jorge López', ubicacion: 'Ciudad', rating: 5,
    texto: 'Recomiendo Anticas Aberturas a todos. Trabajos de alta calidad, atención personalizada y precios justos. Ya les contraté para dos obras.',
    fecha: 'Hace 2 semanas'
  },
  {
    id: 6, nombre: 'Laura Sánchez', ubicacion: 'Guaymallén', rating: 5,
    texto: 'Las ventanas que me instalaron son hermosas y la aislación térmica es increíble. En invierno se nota mucho la diferencia. 100% recomendado.',
    fecha: 'Hace 1 mes'
  }
]

const initials = (nombre) => nombre.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const Testimonios = () => {
  return (
    <section id="testimonios" className="py-24 lg:py-32 bg-[#0d0c0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.07]" />

      <div className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)' }} />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="badge-accent mb-5 mx-auto w-fit">Opiniones Reales</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Lo que dicen nuestros </span>
            <span className="text-accent">clientes</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm">
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
          </p>

          {/* Google rating */}
          <a
            href="https://www.google.com/maps/place/Anticas+Aberturas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-8 px-5 py-2.5 bg-[#141210] border border-white/[0.08] hover:border-accent/30 rounded-xl transition-all"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-white">5.0</span>
            <span className="text-white/50 text-sm">en Google</span>
            <MapPin className="w-3.5 h-3.5 text-accent" />
          </a>
        </motion.div>

        {/* Grid testimonios */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {testimonios.map((t) => (
            <motion.div
              key={t.id}
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group bg-[#141210] border border-white/[0.07] hover:border-accent/25 rounded-2xl p-6 transition-all duration-300 relative flex flex-col"
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-white/[0.05]" />

              {/* Avatar + nombre */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/10 flex items-center justify-center text-white/80 font-bold text-sm flex-shrink-0">
                  {initials(t.nombre)}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.nombre}</p>
                  <p className="text-xs text-white/40 flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-accent/70" />
                    {t.ubicacion}
                  </p>
                </div>
              </div>

              {/* Estrellas */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Texto */}
              <p className="text-white/60 text-sm leading-relaxed flex-1">
                "{t.texto}"
              </p>

              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.06]">
                <span className="text-xs text-white/30">{t.fecha}</span>
                <span className="text-xs text-green-400/80 font-medium">✓ Verificado</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA satisfacción */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#141210] border border-white/[0.07] rounded-2xl p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-3 tracking-tight">
                ¿Querés ser el próximo cliente satisfecho?
              </h3>
              <p className="text-white/50 text-sm mb-6">
                Unite a cientos de familias mendocinas que ya confiaron en nosotros.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Garantía escrita', 'Presupuesto sin cargo', 'Asesoramiento personalizado'].map((item) => (
                  <span key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-4 h-4 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-[10px] text-accent font-bold flex-shrink-0">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <motion.a
                href="https://www.google.com/maps/search/Anticas+Aberturas+Mendoza"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-accent/20"
              >
                <MapPin className="w-4 h-4" />
                Ver reseñas en Google Maps
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonios
