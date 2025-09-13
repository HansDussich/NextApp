import { Clock, Star, Leaf } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const menuItems = [
  {
    id: 1,
    category: 'Entradas',
    items: [
      {
        name: 'Carpaccio de Salmón',
        description: 'Finas láminas de salmón fresco con alcaparras, rúcula y vinagreta de limón',
        price: '$28.000',
        time: '10 min',
        vegetarian: false,
        rating: 4.8,
        image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg'
      },
      {
        name: 'Bruschetta Mediterránea',
        description: 'Pan artesanal tostado con tomate cherry, albahaca fresca y mozzarella',
        price: '$22.000',
        time: '8 min',
        vegetarian: true,
        rating: 4.6,
        image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg'
      }
    ]
  },
  {
    id: 2,
    category: 'Platos Principales',
    items: [
      {
        name: 'Risotto de Mariscos',
        description: 'Arroz arborio con camarones, calamares y mejillones en salsa de azafrán',
        price: '$45.000',
        time: '25 min',
        vegetarian: false,
        rating: 4.9,
        image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg'
      },
      {
        name: 'Filete de Res Wellington',
        description: 'Filete envuelto en hojaldre con paté de hongos y salsa de vino tinto',
        price: '$52.000',
        time: '30 min',
        vegetarian: false,
        rating: 4.7,
        image: 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg'
      },
      {
        name: 'Pasta Pappardelle Vegana',
        description: 'Pasta fresca con ragú de vegetales y queso de anacardo',
        price: '$38.000',
        time: '20 min',
        vegetarian: true,
        rating: 4.5,
        image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg'
      }
    ]
  },
  {
    id: 3,
    category: 'Postres',
    items: [
      {
        name: 'Tiramisú Clásico',
        description: 'El auténtico postre italiano con mascarpone, café y cacao',
        price: '$18.000',
        time: '5 min',
        vegetarian: true,
        rating: 4.8,
        image: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg'
      },
      {
        name: 'Crème Brûlée',
        description: 'Crema de vainilla con costra de azúcar caramelizada',
        price: '$20.000',
        time: '5 min',
        vegetarian: true,
        rating: 4.7,
        image: 'https://images.pexels.com/photos/887853/pexels-photo-887853.jpeg'
      }
    ]
  }
];

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Nuestro Menú</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Descubre una selección de platos cuidadosamente elaborados con ingredientes frescos y técnicas culinarias excepcionales
          </p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {menuItems.map((category, categoryIndex) => (
            <div key={category.id} className="mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">
                {category.category}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, itemIndex) => (
                  <Card key={itemIndex} className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
                    <div className="relative overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        {item.vegetarian && (
                          <Badge className="bg-green-500 hover:bg-green-600">
                            <Leaf className="w-3 h-3 mr-1" />
                            Vegetariano
                          </Badge>
                        )}
                      </div>
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-amber-500 fill-current" />
                          <span className="text-sm font-semibold">{item.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-2xl font-bold text-amber-600">
                          {item.price}
                        </span>
                      </div>
                      
                      <p className="text-slate-600 mb-4 leading-relaxed">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-slate-500">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm">{item.time}</span>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                        >
                          Ordenar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">¿Te gustó nuestro menú?</h2>
          <p className="text-xl mb-8 opacity-90">
            Reserva tu mesa y disfruta de una experiencia gastronómica única
          </p>
          <Link href="/reservas">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg rounded-full">
              Hacer Reserva
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}