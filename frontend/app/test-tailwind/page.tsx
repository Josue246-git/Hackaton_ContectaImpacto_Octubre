export default function TestTailwind() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-8">
      <div className="max-w-2xl bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Prueba de Tailwind CSS
        </h1>

        <div className="space-y-4">
          <p className="text-lg text-gray-600">
            Si ves este contenido con estilos correctos, Tailwind está funcionando.
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-red-500 text-white p-4 rounded-lg text-center">
              Rojo
            </div>
            <div className="bg-green-500 text-white p-4 rounded-lg text-center">
              Verde
            </div>
            <div className="bg-blue-500 text-white p-4 rounded-lg text-center">
              Azul
            </div>
          </div>

          <div className="flex gap-2">
            <button className="btn-primary">
              Botón Primario
            </button>
            <button className="btn-secondary">
              Botón Secundario
            </button>
            <button className="btn-outline">
              Botón Outline
            </button>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold mb-2">Card de prueba</h3>
            <p className="text-gray-600">
              Este es un componente card definido en globals.css
            </p>
          </div>

          <input
            type="text"
            placeholder="Input de prueba"
            className="input"
          />

          <div className="bg-primary-600 text-white p-4 rounded-lg">
            Color primario personalizado (600)
          </div>

          <div className="bg-secondary-200 text-secondary-900 p-4 rounded-lg">
            Color secundario personalizado (200)
          </div>
        </div>
      </div>
    </div>
  )
}
