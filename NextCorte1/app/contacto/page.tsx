import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ContactoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Título */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Contáctanos
        </h1>
        <p className="text-xl text-gray-600">
          Estamos aquí para ayudarte
        </p>
      </div>

      {/* Información de contacto */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        
        {/* Información */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Información de Contacto
          </h2>

          {/* Dirección */}
          <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-md">
            <MapPin className="w-6 h-6 text-purple-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-800">Dirección</h3>
              <p className="text-gray-600">
                Calle 123 #45-67<br />
                Bogotá, Colombia
              </p>
            </div>
          </div>

          {/* Teléfono */}
          <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-md">
            <Phone className="w-6 h-6 text-purple-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-800">Teléfono</h3>
              <p className="text-gray-600">+57 1 234 5678</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-md">
            <Mail className="w-6 h-6 text-purple-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-800">Email</h3>
              <p className="text-gray-600">info@miapp.com</p>
            </div>
          </div>

          {/* Horarios */}
          <div className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-md">
            <Clock className="w-6 h-6 text-purple-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-800">Horarios</h3>
              <div className="text-gray-600">
                <p>Lunes - Viernes: 9:00 AM - 6:00 PM</p>
                <p>Sábados: 9:00 AM - 2:00 PM</p>
                <p>Domingos: Cerrado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mapa simulado */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="h-64 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Nuestra Ubicación</h3>
              <p className="text-gray-600">Centro de Bogotá</p>
            </div>
          </div>
          
          {/* Información adicional */}
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              ¿Cómo llegar?
            </h3>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li>• Estación de TransMilenio más cercana: Avenida Jiménez</li>
              <li>• Parqueadero disponible</li>
              <li>• Acceso para personas con discapacidad</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Enlaces a otros módulos */}
      <div className="text-center mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Explora Más
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/productos">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Ver Productos
            </button>
          </Link>
          <Link href="/registro">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
              Registrarse
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}