import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'

const servicios = [
  {
    title: 'Ventanas de Aluminio',
    description: 'Diseños modernos con máxima aislación térmica y acústica. Corredizas, de abrir y pivotantes.',
    features: ['Vidrio DVH', 'Herrajes Inoxidables', 'Malla Mosquitero'],
    badge: 'Más Vendido',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Puertas Premium',
    description: 'Puertas de entrada, corredizas y plegadizas con sistemas de seguridad avanzados.',
    features: ['Cierre de Seguridad', 'Vidrio Templado', 'Perfiles Reforzados'],
    badge: 'Calidad ISO',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Vitrinas y Mamparas',
    description: 'Soluciones integrales para comercios con diseños elegantes y funcionales.',
    features: ['Perfiles Finos', 'Iluminación LED', 'Fácil Mantenimiento'],
    badge: null,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Medias Bañeras',
    description: 'Fabricación a medida con acabados perfectos para cualquier proyecto.',
    features: ['Medida Exacta', 'Terminación Perfecta', 'Durabilidad'],
    badge: null,
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Perfiles de Aluminio',
    description: 'Amplia gama de perfiles para múltiples aplicaciones y sistemas.',
    features: ['Diversos Acabados', 'Alta Resistencia', 'Livianos'],
    badge: null,
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Instalación Profesional',
    description: 'Servicio completo con técnicos calificados y garantía escrita.',
    features: ['Técnicos Calificados', 'Garantía', 'Presupuesto Incluido'],
    badge: 'Incluido',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80'
  }
]

const Servicios = () => {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-[#100f0d] relative overflow-hidden">
      {/* Línea superior */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.07]" />

      {/* Glow ambiental */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] opacity-[0.07]"
        style={{ background: 'radial-gradient(ellipse, #14b8a6 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header sección */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="badge-accent mb-5 w-fit">Nuestros Servicios</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              <span className="text-white">Soluciones completas </span>
              <span className="text-accent">en Aluminio</span>
            </h2>
            <p className="text-white/50 max-w-sm text-sm leading-relaxed lg:text-right">
              Fabricamos y colocamos todo tipo de aberturas para proyectos residenciales y comerciales.
            </p>
          </div>
        </motion.div>

        {/* Grid de tarjetas */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicios.map((servicio, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="group relative bg-[#141210] border border-white/[0.07] hover:border-accent/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col"
            >
              {/* Imagen */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={servicio.image}
                  alt={servicio.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent" />

                {servicio.badge && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-accent text-white text-[10px] font-bold rounded-full uppercase tracking-wide">
                    {servicio.badge}
                  </div>
                )}
              </div>

              {/* Contenido */}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-accent transition-colors">
                  {servicio.title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed flex-1 mb-4">
                  {servicio.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {servicio.features.map((f, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white/[0.05] text-white/65 text-xs rounded-lg border border-white/[0.06]">
                      {f}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-1.5 text-xs font-semibold text-accent/70 hover:text-accent transition-colors mt-auto">
                  Ver detalle
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Línea bottom hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>

        {/* CTA cotización */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl border border-white/[0.07] bg-[#141210] p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-2 tracking-tight">
              ¿Necesitás una cotización personalizada?
            </h3>
            <p className="text-white/50 max-w-lg">
              Te asesoramos sin compromiso. Tomamos medidas y presupuestamos tu proyecto completo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <motion.button
              onClick={() => {
                const msg = encodeURIComponent('Hola! Me gustaría solicitar un presupuesto para...')
                window.open(`https://wa.me/542613742404?text=${msg}`, '_blank')
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3.5 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-accent/20 whitespace-nowrap"
            >
              Solicitar Presupuesto
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.a
              href="tel:+542613742404"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3.5 bg-white/[0.05] hover:bg-white/[0.09] text-white rounded-xl font-bold text-sm transition-all border border-white/[0.08] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-accent" />
              261 374-2404
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Servicios
