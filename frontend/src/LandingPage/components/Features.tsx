import React from 'react';
import Section from './Section';
import { BookOpen, Code2, Database, Layers, LockKeyhole, Settings, Users, Zap } from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';

const Features = () => {

  return (
    <section id="features" className="py-20">
      <div className="container px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">¿Por qué Stack Lab?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un entorno seguro para experimentar con tecnologías modernas y patrones de arquitectura
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#f72585" }}
                >
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-primary font-semibold">Experimentación Libre</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Prueba nuevas ideas, rompe cosas y aprende de los errores sin presión de producción.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#7209b7" }}
                >
                  <Layers className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-secondary font-semibold">Arquitectura Hexagonal</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Explora patrones de diseño que separan la lógica de negocio de los detalles técnicos.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#4361ee" }}
                >
                  <Code2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-accent font-semibold">GraphQL Moderno</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Domina las consultas eficientes, subscripciones en tiempo real y el ecosistema GraphQL.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#4cc9f0" }}
                >
                  <Database className="h-6 w-6 text-white" />
                </div>
                <h3 style={{ color: "#4cc9f0" }} className="font-semibold">PostgreSQL + ORM</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Experimenta con Prisma y Drizzle para manejar datos de forma eficiente y type-safe.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "#3a0ca3" }}
                >
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <h3 style={{ color: "#3a0ca3" }} className="font-semibold">Aprendizaje Práctico</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Cada experimento incluye documentación, ejemplos y casos de uso reales.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-[#f72585] to-[#7209b7]">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="bg-gradient-to-r from-[#f72585] to-[#7209b7] bg-clip-text font-semibold">
                  Colaboración en Equipo
                </h3>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Comparte conocimientos, revisa código y crece junto al equipo de desarrollo.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Features;