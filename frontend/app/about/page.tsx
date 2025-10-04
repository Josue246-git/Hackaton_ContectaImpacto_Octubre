import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function About() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sobre ConectaImpacto
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conoce nuestra misión, visión y el equipo detrás de esta plataforma de impacto social
          </p>
        </header>

        {/* Mission Section */}
        <section className="mb-12">
          <Card className="text-center">
            <CardContent>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Misión</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Democratizar el acceso a oportunidades de impacto social, conectando
                profesionales talentosos con organizaciones que buscan generar cambios
                positivos en el mundo. Creemos que cada persona tiene el potencial de
                contribuir a la construcción de una sociedad más justa y sostenible.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Vision Section */}
        <section className="mb-12">
          <Card className="text-center bg-primary/10">
            <CardContent>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Visión</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Ser la plataforma líder en América Latina para la conexión de talento
                con propósito, facilitando la creación de un ecosistema colaborativo
                donde la innovación y el impacto social se encuentren para resolver
                los desafíos más urgentes de nuestro tiempo.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Values Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Nuestros Valores
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent>
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">Transparencia</h3>
                <p className="text-gray-600">Operamos con total transparencia en nuestros procesos y resultados.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-semibold mb-2">Colaboración</h3>
                <p className="text-gray-600">Fomentamos la colaboración entre diferentes sectores y disciplinas.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="text-4xl mb-4">💡</div>
                <h3 className="text-xl font-semibold mb-2">Innovación</h3>
                <p className="text-gray-600">Promovemos soluciones innovadoras para problemas sociales complejos.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-semibold mb-2">Inclusión</h3>
                <p className="text-gray-600">Creamos espacios inclusivos donde todas las voces son valoradas.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-semibold mb-2">Impacto</h3>
                <p className="text-gray-600">Medimos nuestro éxito por el impacto positivo que generamos.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="text-4xl mb-4">♻️</div>
                <h3 className="text-xl font-semibold mb-2">Sostenibilidad</h3>
                <p className="text-gray-600">Buscamos soluciones sostenibles a largo plazo para todos.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Nuestro Equipo
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent>
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  AJ
                </div>
                <h3 className="text-xl font-semibold mb-2">Ana Jiménez</h3>
                <p className="text-gray-600 mb-2">CEO & Fundadora</p>
                <p className="text-sm text-gray-500">
                  Experta en desarrollo social con 15 años de experiencia en ONGs
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  CM
                </div>
                <h3 className="text-xl font-semibold mb-2">Carlos Morales</h3>
                <p className="text-gray-600 mb-2">CTO</p>
                <p className="text-sm text-gray-500">
                  Ingeniero de software con pasión por la tecnología con propósito
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent>
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  LR
                </div>
                <h3 className="text-xl font-semibold mb-2">Lucía Rodríguez</h3>
                <p className="text-gray-600 mb-2">Directora de Impacto</p>
                <p className="text-sm text-gray-500">
                  Especialista en medición de impacto social y sostenibilidad
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <Card className="bg-gray-50">
            <CardContent>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ¿Quieres saber más?
              </h2>
              <p className="text-gray-600 mb-6">
                Estamos siempre dispuestos a conversar sobre cómo podemos trabajar juntos
                para generar un impacto positivo.
              </p>
              <Button size="lg">
                Contáctanos
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}