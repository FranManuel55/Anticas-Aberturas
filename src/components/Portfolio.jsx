import { motion } from 'framer-motion'
import { Camera, Instagram } from 'lucide-react'

// Para agregar una foto: reemplazá `image: null` por `image: '/fotos/nombre.jpg'`
const proyectos = [
  { id: 1, categoria: 'Ventanas', image: null },
  { id: 2, categoria: 'Puertas',  image: null },
  { id: 3, categoria: 'Vitrinas', image: null },
  { id: 4, categoria: 'Ventanas', image: null },
  { id: 5, categoria: 'Puertas',  image: null },
  { id: 6, categoria: 'Vitrinas', image: null },
]

const Placeholder = () => (
  <div className="w-full h-full flex flex-col items-center justify-center gap-3 select-none">
    {/* Patrón punteado de fondo */}
    <div
      className="absolute inset-0 opacity-[0.4]"
      style={{
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)`,
        backgroundSize: '18px 18px',
      }}
    />
    <div className="relative z-10 flex flex-col items-center gap-2">
      <div className="w-12 h-12 rounded-xl border border-dashed border-white/20 flex items-center justify-center">
        <Camera className="w-5 h-5 text-white/25" />
      </div>
      <p className="text-xs text-white/25 font-medium">Agregar foto</p>
    </div>
  </div>
)

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-[#100f0d] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.07]" />

      <div className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="badge-accent mb-5 w-fit">Nuestro Trabajo</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              <span className="text-white">Proyectos que </span>
              <span className="text-accent">inspiran</span>
            </h2>
            <p className="text-white/50 max-w-sm text-sm leading-relaxed lg:text-right">
              Cada proyecto es único y personalizado. Conocé algunos de nuestros trabajos en Mendoza.
            </p>
          </div>
        </motion.div>

        {/* Grid — 3 columnas simétricas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {proyectos.map((proyecto, i) => (
            <motion.div
              key={proyecto.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative bg-[#141210] border border-white/[0.07] hover:border-accent/30 rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer aspect-[4/3]"
            >
              {/* Imagen real o placeholder */}
              {proyecto.image ? (
                <>
                  <img
                    src={proyecto.image}
                    alt={proyecto.categoria}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </>
              ) : (
                <div className="absolute inset-0">
                  <Placeholder />
                </div>
              )}

              {/* Badge categoría */}
              <div className="absolute top-3 left-3 z-10">
                <span className="px-2.5 py-1 bg-black/50 backdrop-blur-sm border border-white/[0.12] text-[10px] font-bold text-white/70 rounded-lg uppercase tracking-wide">
                  {proyecto.categoria}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Banner Instagram */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 bg-[#141210] border border-white/[0.07] rounded-2xl p-8 lg:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl font-extrabold text-white mb-1.5">Mirá más trabajos en Instagram</h3>
            <p className="text-white/45 text-sm">Seguinos para ver proyectos diarios y novedades</p>
          </div>
          <motion.a
            href="https://www.instagram.com/anticas.aberturas/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-7 py-3.5 text-white rounded-xl font-bold text-sm whitespace-nowrap flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #f472b6 0%, #a855f7 50%, #f97316 100%)' }}
          >
            <Instagram className="w-5 h-5" />
            @anticas.aberturas
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
