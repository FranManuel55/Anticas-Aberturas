import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Teléfono',
    value: '261 374-2404',
    sub: 'Llamanos cuando quieras',
    href: 'tel:+542613742404',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+54 261 374-2404',
    sub: 'Respondemos al instante',
    href: 'https://wa.me/542613742404',
    accent: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'anticasaberturas@gmail.com',
    sub: 'Para consultas formales',
    href: 'mailto:anticasaberturas@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Luján de Cuyo, Mendoza',
    sub: 'Zona: Gran Mendoza',
  },
  {
    icon: Clock,
    label: 'Horarios',
    value: 'Lun – Vie: 8:00 – 18:00',
    sub: 'Sáb: 9:00 – 13:00',
  },
]

const inputCls =
  'w-full px-4 py-3 bg-[#0d0c0a] border border-white/[0.09] hover:border-white/[0.18] focus:border-accent/50 rounded-xl focus:outline-none focus:ring-1 focus:ring-accent/20 transition-all text-white text-sm placeholder-white/20'

const Contacto = () => {
  const [formData, setFormData] = useState({ nombre: '', telefono: '', email: '', mensaje: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    const message = `Hola! Me gustaría contactarlos.%0A%0A*Nombre:* ${formData.nombre}%0A*Teléfono:* ${formData.telefono}%0A*Email:* ${formData.email}%0A*Mensaje:* ${formData.mensaje}`
    setTimeout(() => {
      window.open(`https://wa.me/542613742404?text=${message}`, '_blank')
      setIsSubmitting(false)
      setFormData({ nombre: '', telefono: '', email: '', mensaje: '' })
    }, 800)
  }

  const handleWhatsAppDirect = () => {
    const message = encodeURIComponent('Hola! Me gustaría recibir información sobre sus servicios de aberturas de aluminio.')
    window.open(`https://wa.me/542613742404?text=${message}`, '_blank')
  }

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-[#100f0d] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.07]" />

      {/* Glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[120px] opacity-[0.06]"
        style={{ background: 'radial-gradient(ellipse, #14b8a6 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="badge-accent mb-5 w-fit">Contacto</div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              <span className="text-white">Estamos </span>
              <span className="text-accent">para vos</span>
            </h2>
            <p className="text-white/50 max-w-sm text-sm leading-relaxed lg:text-right">
              Contactanos hoy mismo y comenzá a planificar tu proyecto de aberturas de aluminio.
            </p>
          </div>
        </motion.div>

        {/* Layout principal */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* ── Columna izquierda: Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-3"
          >
            {contactInfo.map((item, i) => {
              const Icon = item.icon
              const Tag = item.href ? 'a' : 'div'
              const linkProps = item.href
                ? {
                    href: item.href,
                    target: item.href.startsWith('http') ? '_blank' : undefined,
                    rel: item.href.startsWith('http') ? 'noopener noreferrer' : undefined,
                  }
                : {}

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <Tag
                    {...linkProps}
                    className={`flex items-center gap-4 p-4 bg-[#141210] border rounded-2xl transition-all duration-200 group ${
                      item.href
                        ? item.accent
                          ? 'border-accent/20 hover:border-accent/50 hover:bg-accent/5 cursor-pointer'
                          : 'border-white/[0.07] hover:border-white/[0.15] cursor-pointer'
                        : 'border-white/[0.07]'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                        item.accent
                          ? 'bg-accent/15 group-hover:bg-accent/25'
                          : 'bg-white/[0.05] group-hover:bg-white/[0.09]'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${item.accent ? 'text-accent' : 'text-white/50 group-hover:text-white/70'} transition-colors`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-0.5">
                        {item.label}
                      </p>
                      <p className={`text-sm font-semibold truncate ${item.accent ? 'text-accent' : 'text-white/85'}`}>
                        {item.value}
                      </p>
                      <p className="text-xs text-white/35 mt-0.5">{item.sub}</p>
                    </div>
                    {item.href && (
                      <div className={`text-xs font-medium flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${item.accent ? 'text-accent' : 'text-white/40'}`}>
                        →
                      </div>
                    )}
                  </Tag>
                </motion.div>
              )
            })}
          </motion.div>

          {/* ── Columna derecha: Formulario ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#141210] border border-white/[0.07] rounded-2xl p-6 lg:p-8"
          >
            <h3 className="text-lg font-bold text-white mb-1">Envianos un mensaje</h3>
            <p className="text-white/35 text-xs mb-6">Te respondemos en menos de 24 horas.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-white/35 mb-2 uppercase tracking-widest">
                    Nombre *
                  </label>
                  <input
                    type="text" name="nombre" value={formData.nombre}
                    onChange={handleChange} required
                    className={inputCls} placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-white/35 mb-2 uppercase tracking-widest">
                    Teléfono *
                  </label>
                  <input
                    type="tel" name="telefono" value={formData.telefono}
                    onChange={handleChange} required
                    className={inputCls} placeholder="261 XXX-XXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/35 mb-2 uppercase tracking-widest">
                  Email
                </label>
                <input
                  type="email" name="email" value={formData.email}
                  onChange={handleChange}
                  className={inputCls} placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/35 mb-2 uppercase tracking-widest">
                  Mensaje *
                </label>
                <textarea
                  name="mensaje" value={formData.mensaje}
                  onChange={handleChange} required rows={4}
                  className={`${inputCls} resize-none`}
                  placeholder="Contanos sobre tu proyecto..."
                />
              </div>

              <div className="flex gap-3 pt-2">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-accent/20 disabled:opacity-50"
                >
                  {isSubmitting ? 'Enviando…' : <><Send className="w-4 h-4" /> Enviar mensaje</>}
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 px-5 py-3.5 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-white rounded-xl font-bold text-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Banner presupuesto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 relative rounded-2xl overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 60%, #065f46 100%)' }}
          />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 p-8 lg:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-2">Sin costo adicional</p>
              <h3 className="text-2xl font-extrabold text-white mb-1.5">Presupuesto a Domicilio</h3>
              <p className="text-white/65 text-sm max-w-md leading-relaxed">
                Te visitamos para tomar medidas y darte un presupuesto detallado. Cubrimos todo el Gran Mendoza.
              </p>
            </div>
            <motion.button
              onClick={handleWhatsAppDirect}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-7 py-3.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white rounded-xl font-bold text-sm transition-all whitespace-nowrap flex-shrink-0 backdrop-blur-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Solicitar Visita Técnica
            </motion.button>
          </div>
        </motion.div>

        {/* Mapa */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6"
        >
          <div className="rounded-2xl overflow-hidden border border-white/[0.07]">
            <div className="flex items-center gap-3 px-5 py-3.5 bg-[#141210] border-b border-white/[0.07]">
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-white text-sm font-bold">Nuestra ubicación</p>
                <p className="text-white/35 text-xs">Luján de Cuyo, Mendoza</p>
              </div>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.7236576!2d-68.9756067!3d-33.0372439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967ddf0b737af09d%3A0x4dc6aba9c827652c!2sANTICAS%20ABERTURAS!5e0!3m2!1ses!2sar!4v1716000000000!5m2!1ses!2sar"
              width="100%" height="360"
              style={{ border: 0, filter: 'invert(88%) hue-rotate(180deg) contrast(1.1) saturate(1.1)' }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Anticas Aberturas"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contacto
