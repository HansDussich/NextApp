'use client';

import { useState } from 'react';
import { User, Mail, Phone, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function RegistroPage() {
  // Estados para los 3 campos del formulario
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  
  // Estado para mostrar si el formulario fue enviado
  const [enviado, setEnviado] = useState(false);
  
  // Estado para errores
  const [errores, setErrores] = useState({});

  // Función para validar el formulario
  const validarFormulario = () => {
    const nuevosErrores = {};

    // Validar nombre
    if (!nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    }

    // Validar email
    if (!email.trim()) {
      nuevosErrores.email = 'El email es obligatorio';
    } else if (!email.includes('@')) {
      nuevosErrores.email = 'El email no es válido';
    }

    // Validar teléfono
    if (!telefono.trim()) {
      nuevosErrores.telefono = 'El teléfono es obligatorio';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // Función para manejar el envío del formulario
  const manejarEnvio = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    if (validarFormulario()) {
      console.log('Datos del formulario:', { nombre, email, telefono });
      setEnviado(true);
    }
  };

  // Si el formulario fue enviado, mostrar mensaje de éxito
  if (enviado) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            ¡Registro Exitoso!
          </h2>
          <p className="text-gray-600 mb-6">
            Gracias <strong>{nombre}</strong>, tu registro ha sido completado.
          </p>
          <div className="space-y-2 text-sm text-gray-600 mb-6">
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Teléfono:</strong> {telefono}</p>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => {
                setEnviado(false);
                setNombre('');
                setEmail('');
                setTelefono('');
              }}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Nuevo Registro
            </button>
            <Link href="/productos">
              <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors">
                Ver Productos
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Título */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Registro de Usuario
        </h1>
        <p className="text-xl text-gray-600">
          Completa el formulario para registrarte
        </p>
      </div>

      {/* Formulario */}
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
        <form onSubmit={manejarEnvio} className="space-y-6">
          
          {/* Campo Nombre */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              <User className="w-4 h-4 inline mr-2" />
              Nombre Completo
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingresa tu nombre completo"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errores.nombre 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {errores.nombre && (
              <p className="text-red-500 text-sm mt-1">{errores.nombre}</p>
            )}
          </div>

          {/* Campo Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              <Mail className="w-4 h-4 inline mr-2" />
              Correo Electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errores.email 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {errores.email && (
              <p className="text-red-500 text-sm mt-1">{errores.email}</p>
            )}
          </div>

          {/* Campo Teléfono */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              <Phone className="w-4 h-4 inline mr-2" />
              Teléfono
            </label>
            <input
              type="tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="300 123 4567"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errores.telefono 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {errores.telefono && (
              <p className="text-red-500 text-sm mt-1">{errores.telefono}</p>
            )}
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Registrarse
          </button>
        </form>

        {/* Enlace a otros módulos */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 mb-3">¿Ya tienes cuenta?</p>
          <Link href="/contacto">
            <button className="text-purple-600 hover:text-purple-700 font-medium">
              Ir a Contacto →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}