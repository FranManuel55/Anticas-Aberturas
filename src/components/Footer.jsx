import { Instagram, Facebook, Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const services = [
    'Ventanas de Aluminio',
    'Puertas Corredizas',
    'Vitrinas y Mamparas',
    'Medias Bañeras',
    'Perfiles de Aluminio',
    'Instalación Profesional',
  ]

  const contact = [
    { icon: Phone,   value: '261 374-2404',              sub: null,                href: 'tel:+542613742404' },
    { icon: Mail,    value: 'anticasaberturas@gmail.com', sub: null,                href: 'mailto:anticasaberturas@gmail.com' },
    { icon: MapPin,  value: 'Luján de Cuyo, Mendoza',    sub: 'Gran Mendoza',      href: null },
    { icon: Clock,   value: 'Lun – Vie: 8:00 – 18:00',  sub: 'Sáb: 9:00 – 13:00', href: null },
  ]

  const socials = [
    {
      href: 'https://www.instagram.com/anticas.aberturas/',
      icon: Instagram,
      label: 'Instagram',
    },
    {
      href: 'https://www.facebook.com/anticasaberturas',
      icon: Facebook,
      label: 'Facebook',
    },
    {
      href: 'https://wa.me/542613742404',
      icon: MessageCircle,
      label: 'WhatsApp',
    },
  ]

  return (
    <footer className="bg-[#0d0c0a] border-t border-white/[0.07] relative overflow-hidden">

      {/* Glow sutil arriba */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] opacity-[0.05]"
        style={{ background: 'radial-gradient(ellipse, #14b8a6 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Grid principal */}
        <div className="py-16 lg:py-20 grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 lg:gap-16">

          {/* ── Marca ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                <span className="font-black text-sm text-white tracking-tight">AA</span>
              </div>
              <div>
                <p className="font-black text-lg text-white tracking-tight leading-none">ANTICAS</p>
                <p className="text-[9px] text-white/30 mt-0.5 tracking-[0.22em] uppercase font-medium">Aberturas de Aluminio</p>
              </div>
            </div>

            <p className="text-white/45 text-sm leading-relaxed mb-8 max-w-xs">
              Más de <span className="text-white/75 font-semibold">15 años</span> fabricando aberturas y perfiles de aluminio de la más alta calidad en Mendoza.
            </p>

            {/* Redes */}
            <div className="flex items-center gap-2 mb-7">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Status */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-accent/10 border border-accent/20">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
              <span className="text-xs text-accent/90 font-medium">Respondemos al instante</span>
            </div>
          </motion.div>

          {/* ── Servicios ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-accent" />
              Servicios
            </h3>
            <ul className="space-y-3">
              {services.map((item, i) => (
                <li key={i}>
                  <a
                    href="#servicios"
                    className="text-sm text-white/45 hover:text-white transition-colors duration-150"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Contacto ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
          >
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-accent" />
              Contacto
            </h3>
            <ul className="space-y-4">
              {contact.map((item, i) => {
                const Icon = item.icon
                const Tag = item.href ? 'a' : 'div'
                return (
                  <li key={i}>
                    <Tag
                      {...(item.href ? { href: item.href } : {})}
                      className={`flex items-start gap-3 group ${item.href ? 'cursor-pointer' : ''}`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-accent/25 group-hover:bg-accent/8 transition-all">
                        <Icon className="w-3.5 h-3.5 text-accent/60 group-hover:text-accent transition-colors" />
                      </div>
                      <div>
                        <p className={`text-sm font-medium leading-snug ${item.href ? 'text-white/60 group-hover:text-white/90' : 'text-white/60'} transition-colors`}>
                          {item.value}
                        </p>
                        {item.sub && <p className="text-xs text-white/30 mt-0.5">{item.sub}</p>}
                      </div>
                    </Tag>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/25 text-xs">
            © {currentYear} <span className="text-white/45 font-semibold">Anticas Aberturas</span>. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">Términos</a>
            <a href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">Privacidad</a>
            <span className="text-white/20 text-xs">Hecho en Mendoza</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
