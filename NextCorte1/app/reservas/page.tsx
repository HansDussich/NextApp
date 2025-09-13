'use client';

import { useState } from 'react';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';

export default function ReservasPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    fecha: '',
    personas: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    } else if (formData.nombre.trim().length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.fecha) {
      newErrors.fecha = 'La fecha es obligatoria';
    } else {
      const selectedDate = new Date(formData.fecha);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.fecha = 'La fecha no puede ser anterior a hoy';
      }
    }

    if (!formData.personas) {
      newErrors.personas = 'Debe seleccionar el número de personas';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitted(true);
      // Aquí normalmente se enviarían los datos a un servidor
      console.log('Datos de reserva:', formData);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      fecha: '',
      personas: ''
    });
    setIsSubmitted(false);
    setErrors({});
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center border-0 shadow-2xl">
            <CardContent className="p-12">
              <div className="mb-8">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h1 className="text-4xl font-bold text-slate-900 mb-4">¡Reserva Confirmada!</h1>
                <p className="text-xl text-slate-600">
                  Gracias por elegir Bella Vista, <strong>{formData.nombre}</strong>
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-2xl mb-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Detalles de tu reserva:</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-3">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <span><strong>Fecha:</strong> {new Date(formData.fecha).toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <Users className="w-5 h-5 text-green-600" />
                    <span><strong>Personas:</strong> {formData.personas}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span><strong>Hora sugerida:</strong> 19:30</span>
                  </div>
                </div>
              </div>
              
              <p className="text-slate-600 mb-8">
                Nos pondremos en contacto contigo para confirmar la hora exacta. 
                ¡Esperamos verte pronto!
              </p>
              
              <div className="space-y-4">
                <Button 
                  onClick={resetForm}
                  variant="outline"
                  className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                >
                  Hacer otra reserva
                </Button>
                <div>
                  <Link href="/menu">
                    <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                      Ver nuestro menú
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Reserva tu Mesa</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Asegura tu lugar en Bella Vista y prepárate para una experiencia gastronómica inolvidable
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Información del restaurante */}
              <div>
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl text-slate-900">¿Por qué reservar?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <Calendar className="w-6 h-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-slate-900">Mesa garantizada</h3>
                        <p className="text-slate-600 text-sm">
                          Asegura tu mesa en la fecha y hora que prefieras
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Users className="w-6 h-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-slate-900">Atención personalizada</h3>
                        <p className="text-slate-600 text-sm">
                          Preparamos todo especialmente para tu grupo
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-slate-900">Sin esperas</h3>
                        <p className="text-slate-600 text-sm">
                          Tu mesa estará lista cuando llegues
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="mt-8 p-6 bg-amber-100 rounded-2xl">
                  <h3 className="font-semibold text-amber-800 mb-2">Horarios de atención</h3>
                  <div className="text-amber-700 text-sm space-y-1">
                    <p><strong>Lunes - Jueves:</strong> 12:00 - 22:00</p>
                    <p><strong>Viernes - Domingo:</strong> 12:00 - 23:00</p>
                  </div>
                </div>
              </div>

              {/* Formulario */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-900">Datos de reserva</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Campo Nombre */}
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-slate-700 font-medium">
                        Nombre completo *
                      </Label>
                      <Input
                        id="nombre"
                        type="text"
                        placeholder="Ingresa tu nombre completo"
                        value={formData.nombre}
                        onChange={(e) => handleInputChange('nombre', e.target.value)}
                        className={`transition-all duration-200 ${
                          errors.nombre 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-slate-300 focus:border-amber-500'
                        }`}
                      />
                      {errors.nombre && (
                        <p className="text-red-500 text-sm">{errors.nombre}</p>
                      )}
                    </div>

                    {/* Campo Fecha */}
                    <div className="space-y-2">
                      <Label htmlFor="fecha" className="text-slate-700 font-medium">
                        Fecha de reserva *
                      </Label>
                      <Input
                        id="fecha"
                        type="date"
                        value={formData.fecha}
                        onChange={(e) => handleInputChange('fecha', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className={`transition-all duration-200 ${
                          errors.fecha 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-slate-300 focus:border-amber-500'
                        }`}
                      />
                      {errors.fecha && (
                        <p className="text-red-500 text-sm">{errors.fecha}</p>
                      )}
                    </div>

                    {/* Campo Personas */}
                    <div className="space-y-2">
                      <Label htmlFor="personas" className="text-slate-700 font-medium">
                        Número de personas *
                      </Label>
                      <Select 
                        value={formData.personas} 
                        onValueChange={(value) => handleInputChange('personas', value)}
                      >
                        <SelectTrigger className={`transition-all duration-200 ${
                          errors.personas 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-slate-300 focus:border-amber-500'
                        }`}>
                          <SelectValue placeholder="Selecciona el número de personas" />
                        </SelectTrigger>
                        <SelectContent>
                          {[...Array(12)].map((_, i) => (
                            <SelectItem key={i + 1} value={(i + 1).toString()}>
                              {i + 1} {i === 0 ? 'persona' : 'personas'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.personas && (
                        <p className="text-red-500 text-sm">{errors.personas}</p>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-[1.02]"
                    >
                      Confirmar Reserva
                    </Button>

                    <p className="text-xs text-slate-500 text-center">
                      * Campos obligatorios. Al enviar este formulario, aceptas nuestros términos y condiciones.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">¿Tienes alguna pregunta?</h2>
          <p className="text-xl mb-8 opacity-90">
            Contáctanos directamente para consultas especiales o eventos
          </p>
          <Link href="/contacto">
            <Button variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white px-8 py-3 text-lg rounded-full">
              Contactar
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}