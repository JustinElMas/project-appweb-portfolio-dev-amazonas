import { useState } from "react"

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="font-sans">
      
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          
          <h1 className="text-2xl font-bold text-blue-600">
            PDM 💻🔥
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 font-medium">
            <li><a href="#" className="hover:text-blue-600">Inicio</a></li>
            <li><a href="#" className="hover:text-blue-600">Servicios</a></li>
            <li><a href="#" className="hover:text-blue-600">Nosotros</a></li>
            <li><a href="#" className="hover:text-blue-600">Contacto</a></li>
          </ul>

          {/* Mobile Button */}
          <button 
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white px-6 pb-4 space-y-3">
            <a href="#" className="block">Inicio</a>
            <a href="#" className="block">Servicios</a>
            <a href="#" className="block">Nosotros</a>
            <a href="#" className="block">Contacto</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center px-6">
        <div className="max-w-2xl mt-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Crea tu presencia digital 🚀
          </h2>
          <p className="text-lg md:text-xl mb-8">
            Somos PROGRAMADORES DEL AMAZONAS Diseñamos landing pages modernas y optimizadas para convertir visitantes en clientes.
          </p>
          <div className="space-x-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
              Empezar
            </button>
            <button className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition">
              Ver más
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}

export default App
