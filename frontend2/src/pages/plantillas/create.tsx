import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

type IndicatorType = "Numérico" | "Texto" | "Fecha" | "Booleano";
type EjeType = "Eje X" | "Eje Y";

interface Indicator {
  id: string;
  nombre: string;
  tipo: IndicatorType;
  eje: EjeType;
}

export function PlantillasCreate() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [indicators, setIndicators] = useState<Indicator[]>([
    { id: "1", nombre: "", tipo: "Numérico", eje: "Eje Y" },
  ]);

  const addIndicator = () => {
    setIndicators([
      ...indicators,
      {
        id: Date.now().toString(),
        nombre: "",
        tipo: "Numérico",
        eje: "Eje Y",
      },
    ]);
  };

  const removeIndicator = (id: string) => {
    if (indicators.length > 1) {
      setIndicators(indicators.filter((ind) => ind.id !== id));
    }
  };

  const updateIndicator = (
    id: string,
    field: keyof Indicator,
    value: string
  ) => {
    setIndicators(
      indicators.map((ind) => (ind.id === id ? { ...ind, [field]: value } : ind))
    );
  };

  const handleCancel = () => {
    // Navigate back or reset form
    setNombre("");
    setDescripcion("");
    setIndicators([{ id: "1", nombre: "", tipo: "Numérico", eje: "Eje Y" }]);
  };

  const handleSave = () => {
    // TODO: Save to Supabase
    console.log({ nombre, descripcion, indicators });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Creador de Plantillas</h1>
          <p className="text-muted-foreground text-lg">
            Diseña y personaliza tus plantillas con facilidad.
          </p>
        </div>

        {/* Main Form */}
        <Card className="bg-background/80 backdrop-blur-sm border-muted shadow-lg">
          <CardContent className="pt-8 space-y-8">
            {/* Información General */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Información General</h2>

              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre de la Plantilla</Label>
                <Input
                  id="nombre"
                  placeholder="Ej: Reporte Mensual de Ventas"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  placeholder="Una breve descripción de para qué se utiliza esta plantilla."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="min-h-[120px] text-base resize-none"
                />
              </div>
            </div>

            <div className="border-t border-muted" />

            {/* Indicadores */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Indicadores</h2>

              <div className="space-y-4">
                {indicators.map((indicator, index) => (
                  <div
                    key={indicator.id}
                    className="grid grid-cols-[1fr_1fr_1fr_auto] gap-4 items-end"
                  >
                    <div className="space-y-2">
                      <Label htmlFor={`nombre-${indicator.id}`}>Nombre</Label>
                      <Input
                        id={`nombre-${indicator.id}`}
                        placeholder="Ej: Ingresos"
                        value={indicator.nombre}
                        onChange={(e) =>
                          updateIndicator(indicator.id, "nombre", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`tipo-${indicator.id}`}>Tipo</Label>
                      <Select
                        value={indicator.tipo}
                        onValueChange={(value) =>
                          updateIndicator(
                            indicator.id,
                            "tipo",
                            value as IndicatorType
                          )
                        }
                      >
                        <SelectTrigger id={`tipo-${indicator.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Numérico">Numérico</SelectItem>
                          <SelectItem value="Texto">Texto</SelectItem>
                          <SelectItem value="Fecha">Fecha</SelectItem>
                          <SelectItem value="Booleano">Booleano</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`eje-${indicator.id}`}>Eje</Label>
                      <Select
                        value={indicator.eje}
                        onValueChange={(value) =>
                          updateIndicator(indicator.id, "eje", value as EjeType)
                        }
                      >
                        <SelectTrigger id={`eje-${indicator.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Eje X">Eje X</SelectItem>
                          <SelectItem value="Eje Y">Eje Y</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeIndicator(indicator.id)}
                      disabled={indicators.length === 1}
                      className="h-9 w-9"
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                    </Button>
                  </div>
                ))}

                {/* Add Indicator Button */}
                <button
                  onClick={addIndicator}
                  className="w-full py-4 border-2 border-dashed border-muted-foreground/25 rounded-md hover:border-primary/50 hover:bg-muted/30 transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">Agregar Indicador</span>
                </button>
              </div>
            </div>

            <div className="border-t border-muted" />

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" size="lg" onClick={handleCancel}>
                Cancelar
              </Button>
              <Button size="lg" onClick={handleSave}>
                Guardar Plantilla
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default PlantillasCreate;
