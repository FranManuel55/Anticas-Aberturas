import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const WhatsAppFloat = () => {
  return (
    <motion.a
      href="https://wa.me/542613742404?text=Hola!%20Me%20gustaria%20hacer%20una%20consulta%20sobre%3A%20"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center bg-green-500 hover:bg-green-600 shadow-2xl shadow-green-500/40 transition-colors"
      aria-label="Chatear por WhatsApp"
    >
      <span className="absolute inset-0 rounded-full animate-ping opacity-30 bg-green-400" />
      <MessageCircle className="w-8 h-8 text-white relative z-10" />
    </motion.a>
  )
}

export default WhatsAppFloat
