import Header from './components/Header'
import Hero from './components/Hero'
import Servicios from './components/Servicios'
import Proceso from './components/Proceso'
import Portfolio from './components/Portfolio'
import Testimonios from './components/Testimonios'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  return (
    <div className="min-h-screen bg-metal-950 text-white">
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Proceso />
        <Portfolio />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
