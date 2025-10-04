'use client';
import React, { useState } from 'react';
import { Select, SelectItem, Button } from '@heroui/react';
import CustomHeroInput from '@/shared/components/form/CustomHeroInput';
import CustomHeroTextarea from '@/shared/components/form/CustomHeroTextarea';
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
              <CustomHeroInput
                label="Nombre de la Plantilla"
                placeholder="Ej: Reporte Mensual de Ventas"
                value={nombrePlantilla}
                onChange={(e) => setNombrePlantilla(e.target.value)}
              />

              <CustomHeroTextarea
                label="Descripción"
                placeholder="Una breve descripción de para qué se utiliza esta plantilla."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={4}
              />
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
                    <Input
                      label="Nombre"
                      placeholder="Ej: Ingresos"
                      variant="flat"
                      value={indicador.nombre}
                      onChange={(e) => actualizarIndicador(indicador.id, 'nombre', e.target.value)}
                      labelPlacement="outside"
                      classNames={{
                        label: "text-sm font-medium text-gray-700 mb-2",
                        input: "text-gray-900",
                        inputWrapper: "bg-white border-0"
                      }}
                    />
                    <Select
                      label="Tipo"
                      variant="flat"
                      selectedKeys={[indicador.tipo]}
                      onChange={(e) => actualizarIndicador(indicador.id, 'tipo', e.target.value)}
                      labelPlacement="outside"
                      classNames={{
                        label: "text-sm font-medium text-gray-700 mb-2",
                        value: "text-gray-900",
                        trigger: "bg-white border-0"
                      }}
                    >
                      {tiposIndicador.map((tipo) => (
                        <SelectItem key={tipo.key}>
                          {tipo.label}
                        </SelectItem>
                      ))}
                    </Select>
                    <Select
                      label="Eje"
                      variant="flat"
                      selectedKeys={[indicador.eje]}
                      onChange={(e) => actualizarIndicador(indicador.id, 'eje', e.target.value)}
                      labelPlacement="outside"
                      classNames={{
                        label: "text-sm font-medium text-gray-700 mb-2",
                        value: "text-gray-900",
                        trigger: "bg-white border-0"
                      }}
                    >
                      {ejesIndicador.map((eje) => (
                        <SelectItem key={eje.key}>
                          {eje.label}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>
                  <Button
                    isIconOnly
                    variant="light"
                    onClick={() => eliminarIndicador(indicador.id)}
                    disabled={indicadores.length === 1}
                    className="text-gray-400 hover:text-red-500 min-w-12 h-12"
                  >
                    <Trash2 size={22} />
                  </Button>
                </div>
              ))}
            </div>

            {/* Agregar Indicador */}
            <Button
              onClick={agregarIndicador}
              variant="bordered"
              size="lg"
              className="mt-6 w-full border-2 border-dashed border-gray-300 bg-transparent hover:border-gray-400 text-gray-600 hover:text-gray-800 h-14"
              startContent={<Plus size={22} />}
            >
              Agregar Indicador
            </Button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Botones de Acción */}
          <div className="flex justify-end gap-4">
            <Button
              size="lg"
              variant="flat"
              onClick={handleCancelar}
              className="px-8 text-base bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              Cancelar
            </Button>
            <Button
              size="lg"
              onClick={handleGuardar}
              className="px-8 text-base bg-primary text-white hover:bg-primary-600 shadow-lg"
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
