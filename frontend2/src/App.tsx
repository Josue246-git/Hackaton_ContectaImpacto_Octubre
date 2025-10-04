import { Route, Switch, Link } from 'wouter'
import PlantillaMaker from './pages/PlantillaMaker'

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Bienvenido al Sistema de Plantillas
        </h1>
        <Link href="/plantilla-maker">
          <a className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-300 font-semibold">
            Ir al Creador de Plantillas
          </a>
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/plantilla-maker" component={PlantillaMaker} />
      <Route>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
            <p className="text-gray-600 mb-4">Página no encontrada</p>
            <Link href="/">
              <a className="text-indigo-600 hover:text-indigo-700">Volver al inicio</a>
            </Link>
          </div>
        </div>
      </Route>
    </Switch>
  )
}

export default App
