import Link from 'next/link';
import { Home, Users, Phone } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Título principal */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Bienvenido a Mi Aplicación
        </h1>
        <p className="text-xl text-gray-600">
          Una aplicación simple con 3 módulos conectados
        </p>
      </div>

      {/* Tarjetas de los módulos */}
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        
        {/* Módulo 1: Productos */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-center">
            <Home className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Productos</h2>
            <p className="text-gray-600 mb-4">
              Ve nuestra lista de productos disponibles
            </p>
            <Link href="/productos">
              <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors">
                Ver Productos
              </button>
            </Link>
          </div>
        </div>

        {/* Módulo 2: Formulario */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-center">
            <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Registro</h2>
            <p className="text-gray-600 mb-4">
              Completa el formulario de registro
            </p>
            <Link href="/registro">
              <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors">
                Registrarse
              </button>
            </Link>
          </div>
        </div>

        {/* Módulo 3: Contacto */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="text-center">
            <Phone className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Contacto</h2>
            <p className="text-gray-600 mb-4">
              Información de contacto y ubicación
            </p>
            <Link href="/contacto">
              <button className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition-colors">
                Contactar
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}