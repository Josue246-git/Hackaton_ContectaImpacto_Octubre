import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Users,
  TrendingUp,
  Calendar,
  Plus,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

const stats = [
  {
    title: "Plantillas",
    value: "24",
    description: "Total de plantillas creadas",
    icon: FileText,
    change: "+12%",
    changeType: "positive" as const,
  },
  {
    title: "Proyectos",
    value: "8",
    description: "Proyectos activos",
    icon: TrendingUp,
    change: "+23%",
    changeType: "positive" as const,
  },
  {
    title: "Usuarios",
    value: "156",
    description: "Usuarios registrados",
    icon: Users,
    change: "+5%",
    changeType: "positive" as const,
  },
  {
    title: "Actividad",
    value: "89%",
    description: "Tasa de engagement",
    icon: Calendar,
    change: "-2%",
    changeType: "negative" as const,
  },
];

const recentPlantillas = [
  {
    id: 1,
    title: "Plantilla de Marketing Digital",
    description: "Plantilla para campañas de marketing",
    status: "activo",
    createdAt: "2024-01-15",
    author: "Juan Pérez"
  },
  {
    id: 2,
    title: "Plan de Proyecto Ágil",
    description: "Plantilla para gestión de proyectos ágiles",
    status: "borrador",
    createdAt: "2024-01-14",
    author: "María García"
  },
  {
    id: 3,
    title: "Evaluación de Desempeño",
    description: "Plantilla para evaluaciones de equipo",
    status: "activo",
    createdAt: "2024-01-13",
    author: "Carlos López"
  },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Bienvenido a tu panel de control de ConectaImpacto
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Plantilla
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <div className={`mt-2 text-xs ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change} desde el mes pasado
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Plantillas */}
        <Card>
          <CardHeader>
            <CardTitle>Plantillas Recientes</CardTitle>
            <CardDescription>
              Últimas plantillas creadas o modificadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPlantillas.map((plantilla) => (
                <div key={plantilla.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">{plantilla.title}</h4>
                    <p className="text-xs text-muted-foreground">{plantilla.description}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant={plantilla.status === 'activo' ? 'default' : 'secondary'}>
                        {plantilla.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {plantilla.author} • {plantilla.createdAt}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>
              Accesos directos a funciones comunes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start">
              <Plus className="mr-2 h-4 w-4" />
              Crear Nueva Plantilla
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Ver Todas las Plantillas
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              Gestionar Usuarios
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <TrendingUp className="mr-2 h-4 w-4" />
              Ver Reportes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}