'use client';
import React, { useState } from 'react';
import { Input, Textarea, Select, SelectItem, Button } from '@heroui/react';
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
    { value: 'Numérico', label: 'Numérico' },
    { value: 'Porcentaje', label: 'Porcentaje' },
    { value: 'Moneda', label: 'Moneda' }
  ];

  const ejesIndicador = [
    { value: 'Eje Y', label: 'Eje Y' },
    { value: 'Eje X', label: 'Eje X' }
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
    // Aquí puedes agregar la lógica para guardar la plantilla
  };

  const handleCancelar = () => {
    setNombrePlantilla('');
    setDescripcion('');
    setIndicadores([{ id: '1', nombre: '', tipo: 'Numérico', eje: 'Eje Y' }]);
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 pt-4">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Creador de Plantillas
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Diseña y personaliza tus plantillas con facilidad.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-8">
          {/* Información General */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Información General</h2>
            <div className="space-y-6">
              <div>
                <Input
                  label="Nombre de la Plantilla"
                  placeholder="Ej: Reporte Mensual de Ventas"
                  value={nombrePlantilla}
                  onChange={(e) => setNombrePlantilla(e.target.value)}
                  variant="bordered"
                  classNames={{
                    label: "text-sm font-medium text-gray-700 dark:text-gray-300",
                    input: "text-gray-900 dark:text-white",
                    inputWrapper: "bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600"
                  }}
                />
              </div>
              <div>
                <Textarea
                  label="Descripción"
                  placeholder="Una breve descripción de para qué se utiliza esta plantilla."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  minRows={3}
                  variant="bordered"
                  classNames={{
                    label: "text-sm font-medium text-gray-700 dark:text-gray-300",
                    input: "text-gray-900 dark:text-white",
                    inputWrapper: "bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600"
                  }}
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-gray-700"></div>

          {/* Indicadores */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Indicadores</h2>
            <div className="space-y-4">
              {indicadores.map((indicador) => (
                <div
                  key={indicador.id}
                  className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-grow">
                    <Input
                      label="Nombre"
                      placeholder="Ej: Ingresos"
                      size="sm"
                      variant="bordered"
                      value={indicador.nombre}
                      onChange={(e) => actualizarIndicador(indicador.id, 'nombre', e.target.value)}
                      classNames={{
                        label: "text-xs font-medium text-gray-700 dark:text-gray-300",
                        input: "text-gray-900 dark:text-white",
                        inputWrapper: "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      }}
                    />
                    <Select
                      label="Tipo"
                      size="sm"
                      variant="bordered"
                      selectedKeys={[indicador.tipo]}
                      onChange={(e) => actualizarIndicador(indicador.id, 'tipo', e.target.value)}
                      classNames={{
                        label: "text-xs font-medium text-gray-700 dark:text-gray-300",
                        value: "text-gray-900 dark:text-white",
                        trigger: "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      }}
                    >
                      {tiposIndicador.map((tipo) => (
                        <SelectItem key={tipo.value} value={tipo.value}>
                          {tipo.label}
                        </SelectItem>
                      ))}
                    </Select>
                    <Select
                      label="Eje"
                      size="sm"
                      variant="bordered"
                      selectedKeys={[indicador.eje]}
                      onChange={(e) => actualizarIndicador(indicador.id, 'eje', e.target.value)}
                      classNames={{
                        label: "text-xs font-medium text-gray-700 dark:text-gray-300",
                        value: "text-gray-900 dark:text-white",
                        trigger: "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      }}
                    >
                      {ejesIndicador.map((eje) => (
                        <SelectItem key={eje.value} value={eje.value}>
                          {eje.label}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>
                  <Button
                    isIconOnly
                    color="danger"
                    variant="light"
                    onClick={() => eliminarIndicador(indicador.id)}
                    disabled={indicadores.length === 1}
                    className="min-w-unit-10"
                  >
                    <Trash2 size={20} />
                  </Button>
                </div>
              ))}
            </div>

            {/* Agregar Indicador */}
            <Button
              onClick={agregarIndicador}
              variant="bordered"
              className="mt-6 w-full border-2 border-dashed border-gray-300 dark:border-gray-600 bg-transparent hover:border-primary-500 hover:text-primary-500 text-gray-700 dark:text-gray-300"
              startContent={<Plus size={20} />}
            >
              Agregar Indicador
            </Button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-gray-700"></div>

          {/* Botones de Acción */}
          <div className="flex justify-end gap-4 pt-2">
            <Button
              variant="flat"
              onClick={handleCancelar}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              Cancelar
            </Button>
            <Button
              color="primary"
              onClick={handleGuardar}
              className="px-6 py-3 shadow-md"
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
