import { useState, useEffect } from 'react'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#inicio',      label: 'Inicio' },
    { href: '#servicios',   label: 'Servicios' },
    { href: '#portfolio',   label: 'Portfolio' },
    { href: '#testimonios', label: 'Reseñas' },
    { href: '#contacto',    label: 'Contacto' },
  ]

  const scrollToSection = (href) => {
    setIsMobileMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hola! Me gustaría recibir información sobre sus aberturas de aluminio.')
    window.open(`https://wa.me/542613742404?text=${message}`, '_blank')
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-[#0d0c0a]/90 backdrop-blur-xl border-b border-white/[0.07] py-2.5'
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">

          {/* Logo */}
          <motion.button
            onClick={() => scrollToSection('#inicio')}
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ opacity: 0.85 }}
          >
            {/* Marca cuadrada teal */}
            <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
              <span className="font-black text-sm text-white tracking-tight leading-none">AA</span>
            </div>
            <div className="text-left">
              <p className="font-black text-base text-white tracking-tight leading-none">ANTICAS</p>
              <p className="text-[9px] text-white/40 mt-0.5 tracking-[0.22em] uppercase font-medium">
                Aberturas de Aluminio
              </p>
            </div>
          </motion.button>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white/65 hover:text-white hover:bg-white/[0.05] transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Acciones desktop */}
          <div className="hidden lg:flex items-center gap-2.5">
            <motion.button
              onClick={openWhatsApp}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-accent hover:bg-accent-hover transition-all shadow-lg shadow-accent/20"
            >
              <MessageCircle size={15} />
              <span className="hidden xl:inline">WhatsApp</span>
            </motion.button>
          </div>

          {/* Mobile — botones */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://wa.me/542613742404"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors"
            >
              <MessageCircle size={18} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.08] transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-4.5 h-4.5 text-white" /> : <Menu className="w-4.5 h-4.5 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#0d0c0a]/98 backdrop-blur-xl border-t border-white/[0.07]"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="text-left px-4 py-3 rounded-xl hover:bg-white/[0.06] text-white/80 hover:text-white font-medium text-sm transition-colors flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-accent" />
                  {link.label}
                </motion.button>
              ))}

              <div className="mt-3 pt-3 border-t border-white/[0.07] grid grid-cols-2 gap-2">
                <a
                  href="tel:+542613742404"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-white/[0.06] border border-white/[0.08] text-white rounded-xl font-medium text-sm"
                >
                  <Phone size={15} className="text-accent" />
                  261 374-2404
                </a>
                <a
                  href="https://wa.me/542613742404"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-accent hover:bg-accent-hover text-white rounded-xl font-medium text-sm transition-colors"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
