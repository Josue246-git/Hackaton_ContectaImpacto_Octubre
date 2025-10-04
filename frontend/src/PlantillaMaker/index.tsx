'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Plus, Trash2 } from 'lucide-react';

interface Indicador {
  id: string;
  nombre: string;
  tipo: string;
  eje: string;
}

const PlantillaMaker = () => {
  const [nombrePlantilla, setNombrePlantilla] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [indicadores, setIndicadores] = useState<Indicador[]>([
    { id: '1', nombre: '', tipo: 'Numérico', eje: 'Eje Y' }
  ]);

  const tiposIndicador = [
    { key: 'Numérico', label: 'Numérico' },
    { key: 'Porcentaje', label: 'Porcentaje' },
    { key: 'Moneda', label: 'Moneda' }
  ];

  const ejesIndicador = [
    { key: 'Eje Y', label: 'Eje Y' },
    { key: 'Eje X', label: 'Eje X' }
  ];

  const agregarIndicador = () => {
    const nuevoId = (Math.max(...indicadores.map(i => parseInt(i.id)), 0) + 1).toString();
    setIndicadores([
      ...indicadores,
      { id: nuevoId, nombre: '', tipo: 'Numérico', eje: 'Eje Y' }
    ]);
  };

  const eliminarIndicador = (id: string) => {
    if (indicadores.length > 1) {
      setIndicadores(indicadores.filter(ind => ind.id !== id));
    }
  };

  const actualizarIndicador = (id: string, campo: keyof Indicador, valor: string) => {
    setIndicadores(indicadores.map(ind =>
      ind.id === id ? { ...ind, [campo]: valor } : ind
    ));
  };

  const handleGuardar = () => {
    const plantilla = {
      nombre: nombrePlantilla,
      descripcion,
      indicadores
    };
    console.log('Plantilla guardada:', plantilla);
  };

  const handleCancelar = () => {
    setNombrePlantilla('');
    setDescripcion('');
    setIndicadores([{ id: '1', nombre: '', tipo: 'Numérico', eje: 'Eje Y' }]);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="w-full max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Creador de Plantillas
          </h1>
          <p className="text-lg text-gray-600">
            Diseña y personaliza tus plantillas con facilidad.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl p-10 space-y-10">
          {/* Información General */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Información General</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nombre-plantilla" className="text-sm font-medium">
                  Nombre de la Plantilla
                </Label>
                <Input
                  id="nombre-plantilla"
                  placeholder="Ej: Reporte Mensual de Ventas"
                  value={nombrePlantilla}
                  onChange={(e) => setNombrePlantilla(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion" className="text-sm font-medium">
                  Descripción
                </Label>
                <textarea
                  id="descripcion"
                  placeholder="Una breve descripción de para qué se utiliza esta plantilla."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Indicadores */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Indicadores</h2>
            <div className="space-y-4">
              {indicadores.map((indicador) => (
                <div
                  key={indicador.id}
                  className="flex items-end gap-4 p-6 bg-gray-50 rounded-2xl"
                >
                  <div className="grid grid-cols-3 gap-4 flex-grow">
                    <div className="space-y-2">
                      <Label htmlFor={`nombre-${indicador.id}`} className="text-sm font-medium">
                        Nombre
                      </Label>
                      <Input
                        id={`nombre-${indicador.id}`}
                        placeholder="Ej: Ingresos"
                        value={indicador.nombre}
                        onChange={(e) => actualizarIndicador(indicador.id, 'nombre', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`tipo-${indicador.id}`} className="text-sm font-medium">
                        Tipo
                      </Label>
                      <Select
                        value={indicador.tipo}
                        onValueChange={(value) => actualizarIndicador(indicador.id, 'tipo', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          {tiposIndicador.map((tipo) => (
                            <SelectItem key={tipo.key} value={tipo.key}>
                              {tipo.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`eje-${indicador.id}`} className="text-sm font-medium">
                        Eje
                      </Label>
                      <Select
                        value={indicador.eje}
                        onValueChange={(value) => actualizarIndicador(indicador.id, 'eje', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar eje" />
                        </SelectTrigger>
                        <SelectContent>
                          {ejesIndicador.map((eje) => (
                            <SelectItem key={eje.key} value={eje.key}>
                              {eje.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => eliminarIndicador(indicador.id)}
                    disabled={indicadores.length === 1}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 size={22} />
                  </Button>
                </div>
              ))}
            </div>

            {/* Agregar Indicador */}
            <Button
              onClick={agregarIndicador}
              variant="outline"
              size="lg"
              className="mt-6 w-full border-2 border-dashed border-gray-300 bg-transparent hover:border-gray-400 text-gray-600 hover:text-gray-800 h-14"
            >
              <Plus size={22} className="mr-2" />
              Agregar Indicador
            </Button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Botones de Acción */}
          <div className="flex justify-end gap-4">
            <Button
              size="lg"
              variant="outline"
              onClick={handleCancelar}
              className="px-8 text-base bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              Cancelar
            </Button>
            <Button
              size="lg"
              onClick={handleGuardar}
              className="px-8 text-base bg-primary text-white hover:bg-primary/90"
            >
              Guardar Plantilla
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PlantillaMaker;
