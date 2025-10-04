export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          ConectaImpacto
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Conectando talentos con oportunidades de impacto social
        </p>
      </header>

      {/* Hero Section */}
      <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Transformando el mundo juntos
            </h2>
            <p className="text-gray-600 mb-6">
              Una plataforma que conecta profesionales comprometidos con organizaciones 
              que buscan generar un impacto positivo en la sociedad.
            </p>
            <div className="space-x-4">
              <button className="btn-primary">
                Comenzar ahora
              </button>
              <button className="btn-outline">
                Saber más
              </button>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg p-8 text-center">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold text-gray-800">
              ¡Únete a la revolución del impacto!
            </h3>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="card">
          <div className="text-3xl mb-4">🤝</div>
          <h3 className="text-xl font-semibold mb-2">Conecta</h3>
          <p className="text-gray-600">
            Encuentra profesionales y organizaciones que comparten tu visión de cambio social.
          </p>
        </div>
        <div className="card">
          <div className="text-3xl mb-4">💡</div>
          <h3 className="text-xl font-semibold mb-2">Innova</h3>
          <p className="text-gray-600">
            Desarrolla soluciones creativas para los desafíos más importantes de nuestra sociedad.
          </p>
        </div>
        <div className="card">
          <div className="text-3xl mb-4">🌍</div>
          <h3 className="text-xl font-semibold mb-2">Impacta</h3>
          <p className="text-gray-600">
            Genera un cambio real y medible en las comunidades que más lo necesitan.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600 text-white rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">Nuestro Impacto</h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold">500+</div>
            <div className="text-primary-100">Profesionales</div>
          </div>
          <div>
            <div className="text-3xl font-bold">150+</div>
            <div className="text-primary-100">Organizaciones</div>
          </div>
          <div>
            <div className="text-3xl font-bold">75+</div>
            <div className="text-primary-100">Proyectos</div>
          </div>
          <div>
            <div className="text-3xl font-bold">10K+</div>
            <div className="text-primary-100">Vidas impactadas</div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          ¿Listo para hacer la diferencia?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Únete a nuestra comunidad y comienza a generar impacto hoy mismo.
        </p>
        <button className="btn-primary text-lg px-8 py-3">
          Registrarse gratis
        </button>
      </section>
    </main>
  )
}