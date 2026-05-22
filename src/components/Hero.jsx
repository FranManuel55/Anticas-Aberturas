import { motion } from 'framer-motion'
import { MessageCircle, ArrowRight, Check, Star } from 'lucide-react'

const benefits = [
  { label: 'Fabricación Propia', sub: 'Taller en Mendoza' },
  { label: 'Medición Sin Cargo', sub: 'A domicilio, siempre' },
  { label: 'Garantía Escrita', sub: 'En todos los trabajos' },
  { label: 'Respuesta en 24h', sub: 'Presupuesto rápido' },
]

const Hero = () => {
  const scrollToServicios = () => {
    document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hola! Me gustaría recibir información sobre sus aberturas de aluminio.')
    window.open(`https://wa.me/542613742404?text=${message}`, '_blank')
  }

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0d0c0a]">

      {/* Ambient glow — teal sutil arriba-derecha */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full opacity-[0.08]"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 65%)' }}
      />
      {/* Ambient glow — teal profundo abajo-izquierda */}
      <div
        className="pointer-events-none absolute -bottom-60 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 65%)' }}
      />

      {/* Grilla decorativa sutil */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_460px] gap-10 xl:gap-16 items-center">

          {/* ── Columna izquierda ── */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="badge-accent mb-5 w-fit"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Fabricación en Mendoza
            </motion.div>

            {/* Titular principal */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-[2.6rem] sm:text-[3.25rem] lg:text-[3.75rem] xl:text-[4.5rem] font-black leading-[0.95] tracking-tight mb-6"
            >
              <span className="text-white block">Aberturas</span>
              <span className="text-accent block">de Aluminio</span>
              <span className="text-white/80 block">de Alta Calidad</span>
            </motion.h1>

            {/* Estrellas + reseñas */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-white/50">+200 clientes · 5.0 en Google</span>
            </motion.div>

            {/* Descripción */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/55 max-w-lg leading-relaxed mb-7"
            >
              Más de <strong className="text-white/90 font-semibold">15 años</strong> fabricando ventanas, puertas y perfiles de aluminio con la mejor
              calidad de Mendoza. Cotizá tu proyecto <span className="text-accent font-medium">sin compromiso</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <motion.button
                onClick={openWhatsApp}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2.5 px-7 py-4 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-[0.9375rem] transition-all shadow-lg shadow-accent/20"
              >
                <MessageCircle className="w-5 h-5" />
                Consultar por WhatsApp
              </motion.button>
              <motion.button
                onClick={scrollToServicios}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2.5 px-7 py-4 bg-white/[0.06] hover:bg-white/[0.1] text-white rounded-xl font-bold text-[0.9375rem] transition-all border border-white/10 hover:border-white/20"
              >
                Ver Servicios
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-8 pt-6 border-t border-white/[0.07]"
            >
              {[
                { value: '15+', label: 'Años de experiencia' },
                { value: '500+', label: 'Proyectos realizados' },
                { value: '★ 5.0', label: 'Calificación Google', teal: true },
              ].map((s, i) => (
                <div key={i} className="flex flex-col">
                  <span className={`text-2xl font-black ${s.teal ? 'text-accent' : 'text-white'}`}>
                    {s.value}
                  </span>
                  <span className="text-xs text-white/40 mt-0.5 whitespace-nowrap">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Columna derecha — imagen limpia ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Glow detrás de la imagen */}
            <div
              className="absolute inset-0 rounded-3xl blur-[60px] opacity-20 scale-90"
              style={{ background: 'radial-gradient(ellipse, #14b8a6 0%, transparent 70%)' }}
            />

            <div className="relative rounded-2xl overflow-hidden border border-white/[0.08]" style={{ aspectRatio: '5/6' }}>
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
                alt="Ventana de aluminio premium"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              {/* Info overlay bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="bg-black/50 backdrop-blur-xl border border-white/[0.09] rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-accent font-bold text-sm">Ventana Premium DVH</p>
                      <p className="text-white/55 text-xs mt-0.5">Doble cámara · Aislación térmica</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Badge flotante izquierda */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -left-10 top-1/3 bg-[#141210] border border-white/10 rounded-2xl p-5 shadow-2xl"
            >
              <p className="text-4xl font-black text-accent leading-none">500+</p>
              <p className="text-white/60 text-xs mt-1.5 font-medium">Proyectos</p>
              <p className="text-white/35 text-xs">completados</p>
            </motion.div>

            {/* Badge flotante derecha */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute -right-5 top-[55%] bg-[#141210] border border-white/10 rounded-xl px-4 py-3 shadow-xl"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-white text-xs font-semibold">En stock</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Barra de beneficios ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 pt-7 border-t border-white/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {benefits.map((b) => (
            <div key={b.label} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{b.label}</p>
                <p className="text-white/40 text-xs mt-0.5">{b.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}

export default Hero
