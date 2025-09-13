import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';

export default function ProductosPage() {
  // Lista simple de productos
  const productos = [
    {
      id: 1,
      nombre: 'Laptop Gaming',
      precio: '$1,200,000',
      descripcion: 'Laptop para gaming con alta performance',
      imagen: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      rating: 4.5
    },
    {
      id: 2,
      nombre: 'Smartphone Pro',
      precio: '$800,000',
      descripcion: 'Teléfono inteligente con cámara profesional',
      imagen: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
      rating: 4.8
    },
    {
      id: 3,
      nombre: 'Auriculares Bluetooth',
      precio: '$150,000',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido',
      imagen: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
      rating: 4.3
    },
    {
      id: 4,
      nombre: 'Tablet Pro',
      precio: '$600,000',
      descripcion: 'Tablet profesional para trabajo y entretenimiento',
      imagen: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
      rating: 4.6
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Título de la página */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Nuestros Productos
        </h1>
        <p className="text-xl text-gray-600">
          Descubre nuestra selección de productos tecnológicos
        </p>
      </div>

      {/* Grid de productos */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {productos.map((producto) => (
          <div key={producto.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            
            {/* Imagen del producto */}
            <img 
              src={producto.imagen} 
              alt={producto.nombre}
              className="w-full h-48 object-cover"
            />
            
            {/* Información del producto */}
            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {producto.nombre}
              </h3>
              
              <p className="text-gray-600 mb-3">
                {producto.descripcion}
              </p>
              
              {/* Rating */}
              <div className="flex items-center mb-3">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="ml-1 text-sm text-gray-600">
                  {producto.rating}
                </span>
              </div>
              
              {/* Precio y botón */}
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">
                  {producto.precio}
                </span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors flex items-center">
                  <ShoppingCart className="w-4 h-4 mr-1" />
                  Comprar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Botón para ir al registro */}
      <div className="text-center mt-12">
        <p className="text-gray-600 mb-4">
          ¿Te interesa algún producto? ¡Regístrate para recibir ofertas!
        </p>
        <Link href="/registro">
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors">
            Ir al Registro
          </button>
        </Link>
      </div>
    </div>
  );
}