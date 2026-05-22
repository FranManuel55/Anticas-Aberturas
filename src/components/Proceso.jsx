import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Ruler, ClipboardList, Factory, ShieldCheck } from 'lucide-react'

const pasos = [
  {
    numero: '01',
    icon: MessageCircle,
    titulo: 'Consulta',
    descripcion: 'Nos contactás por WhatsApp o teléfono. Te asesoramos sobre sistemas, materiales y colores sin cargo.',
  },
  {
    numero: '02',
    icon: Ruler,
    titulo: 'Medición',
    descripcion: 'Visitamos tu obra gratuitamente en todo el Gran Mendoza y tomamos las medidas exactas.',
  },
  {
    numero: '03',
    icon: ClipboardList,
    titulo: 'Presupuesto',
    descripcion: 'Recibís tu cotización detallada en menos de 24 horas, sin ningún compromiso.',
  },
  {
    numero: '04',
    icon: Factory,
    titulo: 'Fabricación',
    descripcion: 'Fabricamos cada pieza en nuestro taller propio con materiales de primera calidad.',
  },
  {
    numero: '05',
    icon: ShieldCheck,
    titulo: 'Instalación',
    descripcion: 'Técnicos calificados instalan con precisión. Garantía escrita sobre todos los trabajos.',
  },
]

const Proceso = () => {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const isLineInView = useInView(lineRef, { once: true, margin: '-80px' })

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-[#0d0c0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.07]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.07]" />

      {/* Glow central */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-[0.07]"
        style={{ background: 'radial-gradient(ellipse, #14b8a6 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="badge-accent mb-5 mx-auto w-fit">Cómo Trabajamos</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-white">Proceso simple y </span>
            <span className="text-accent">transparente</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">
            De la primera consulta a la instalación final, cada paso está diseñado para brindarte la mejor experiencia.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative" ref={lineRef}>

          {/* Línea base (fondo) */}
          <div
            className="hidden lg:block absolute top-8 left-[11%] right-[11%] h-px bg-white/[0.06]"
          />

          {/* Línea animada que se dibuja al hacer scroll */}
          <motion.div
            className="hidden lg:block absolute top-8 left-[11%] right-[11%] h-px origin-left"
            style={{
              background: 'linear-gradient(90deg, #14b8a6, #2dd4bf 50%, #14b8a6)',
              scaleX: isLineInView ? 1 : 0,
            }}
            animate={{ scaleX: isLineInView ? 1 : 0 }}
            transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          />

          {/* Partícula que recorre la línea */}
          {isLineInView && (
            <motion.div
              className="hidden lg:block absolute top-[30px] left-[11%] w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(20,184,166,0.8)] z-20"
              initial={{ x: 0, opacity: 1 }}
              animate={{ x: 'calc((100vw - 22%) * 0.78)', opacity: [1, 1, 0] }}
              transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            />
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {pasos.map((paso, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: i * 0.13,
                  duration: 0.5,
                  ease: [0.34, 1.56, 0.64, 1], // spring-like easing
                }}
                className="flex flex-col items-center text-center group"
              >
                {/* Icono con animación de entrada */}
                <div className="relative mb-6 z-10">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: i * 0.13 + 0.15,
                      duration: 0.45,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    className="w-16 h-16 rounded-full bg-[#141210] border border-white/[0.09] flex items-center justify-center group-hover:border-accent/50 group-hover:bg-accent/10 transition-all duration-300"
                  >
                    <paso.icon className="w-7 h-7 text-accent/80 group-hover:text-accent transition-colors" />
                  </motion.div>

                  {/* Badge número */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.13 + 0.3, duration: 0.3, ease: 'backOut' }}
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0d0c0a] border border-accent/60 flex items-center justify-center"
                  >
                    <span className="text-[10px] font-black text-accent">{paso.numero}</span>
                  </motion.div>
                </div>

                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.13 + 0.25 }}
                  className="text-sm font-bold text-white mb-2.5 group-hover:text-accent transition-colors"
                >
                  {paso.titulo}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.13 + 0.35 }}
                  className="text-xs text-white/45 leading-relaxed"
                >
                  {paso.descripcion}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <motion.button
            onClick={() => {
              const msg = encodeURIComponent('Hola! Me gustaría comenzar con una consulta sobre aberturas.')
              window.open(`https://wa.me/542613742404?text=${msg}`, '_blank')
            }}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-[0.9375rem] transition-all shadow-lg shadow-accent/20"
          >
            <MessageCircle className="w-5 h-5" />
            Consultá tu proyecto ahora
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Proceso
