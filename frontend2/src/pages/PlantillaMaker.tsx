import { useState } from 'react'

interface Indicador {
  id: number
  nombre: string
  tipo: 'Numérico' | 'Porcentaje' | 'Moneda'
  eje: 'Eje Y' | 'Eje X'
}

export default function PlantillaMaker() {
  const [nombrePlantilla, setNombrePlantilla] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [indicadores, setIndicadores] = useState<Indicador[]>([
    { id: 1, nombre: '', tipo: 'Numérico', eje: 'Eje Y' }
  ])

  const agregarIndicador = () => {
    const nuevoId = Math.max(...indicadores.map(i => i.id), 0) + 1
    setIndicadores([
      ...indicadores,
      { id: nuevoId, nombre: '', tipo: 'Numérico', eje: 'Eje Y' }
    ])
  }

  const eliminarIndicador = (id: number) => {
    if (indicadores.length > 1) {
      setIndicadores(indicadores.filter(ind => ind.id !== id))
    }
  }

  const actualizarIndicador = (id: number, campo: keyof Indicador, valor: string) => {
    setIndicadores(
      indicadores.map(ind =>
        ind.id === id ? { ...ind, [campo]: valor } : ind
      )
    )
  }

  const handleGuardar = () => {
    console.log({
      nombrePlantilla,
      descripcion,
      indicadores
    })
  }

  const handleCancelar = () => {
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: 1, nombre: '', tipo: 'Numérico', eje: 'Eje Y' }])
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Creador de Plantillas
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Diseña y personaliza tus plantillas con facilidad.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg space-y-8">
          {/* Información General */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Información General</h2>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="nombre-plantilla"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nombre de la Plantilla
                </label>
                <input
                  type="text"
                  id="nombre-plantilla"
                  name="nombre-plantilla"
                  value={nombrePlantilla}
                  onChange={(e) => setNombrePlantilla(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                  placeholder="Ej: Reporte Mensual de Ventas"
                />
              </div>
              <div>
                <label
                  htmlFor="descripcion"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Descripción
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  rows={3}
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                  placeholder="Una breve descripción de para qué se utiliza esta plantilla."
                />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 my-8"></div>

          {/* Indicadores */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Indicadores</h2>
            <div className="space-y-4" id="indicadores-container">
              {indicadores.map((indicador) => (
                <div
                  key={indicador.id}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-grow">
                    <div>
                      <label
                        htmlFor={`indicador-nombre-${indicador.id}`}
                        className="block text-xs font-medium text-gray-600 mb-1"
                      >
                        Nombre
                      </label>
                      <input
                        type="text"
                        id={`indicador-nombre-${indicador.id}`}
                        value={indicador.nombre}
                        onChange={(e) =>
                          actualizarIndicador(indicador.id, 'nombre', e.target.value)
                        }
                        className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                        placeholder="Ej: Ingresos"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`indicador-tipo-${indicador.id}`}
                        className="block text-xs font-medium text-gray-600 mb-1"
                      >
                        Tipo
                      </label>
                      <select
                        id={`indicador-tipo-${indicador.id}`}
                        value={indicador.tipo}
                        onChange={(e) =>
                          actualizarIndicador(
                            indicador.id,
                            'tipo',
                            e.target.value as Indicador['tipo']
                          )
                        }
                        className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                      >
                        <option>Numérico</option>
                        <option>Porcentaje</option>
                        <option>Moneda</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor={`indicador-eje-${indicador.id}`}
                        className="block text-xs font-medium text-gray-600 mb-1"
                      >
                        Eje
                      </label>
                      <select
                        id={`indicador-eje-${indicador.id}`}
                        value={indicador.eje}
                        onChange={(e) =>
                          actualizarIndicador(
                            indicador.id,
                            'eje',
                            e.target.value as Indicador['eje']
                          )
                        }
                        className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                      >
                        <option>Eje Y</option>
                        <option>Eje X</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => eliminarIndicador(indicador.id)}
                    className="text-gray-600 hover:text-red-500 transition-colors duration-300"
                    aria-label="Eliminar indicador"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={agregarIndicador}
              className="mt-6 w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg py-4 text-gray-600 hover:border-indigo-500 hover:text-indigo-500 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
              <span>Agregar Indicador</span>
            </button>
          </div>

          <div className="border-t border-gray-200 my-8"></div>

          {/* Botones de Acción */}
          <div className="flex justify-end gap-4 pt-2">
            <button
              onClick={handleCancelar}
              className="px-6 py-3 rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors duration-300 font-semibold"
            >
              Cancelar
            </button>
            <button
              onClick={handleGuardar}
              className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors duration-300 font-semibold shadow-md hover:shadow-lg"
            >
              Guardar Plantilla
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
