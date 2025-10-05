'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface Indicador {
  id: string
  nombre: string
  tipo: string
  eje_id: number | null
}

interface PlantillaMakerModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (nombre: string, descripcion: string, indicadores: Array<{nombre: string, tipo: string, eje_id: number | null}>) => void
  loading: boolean
}

export const PlantillaMakerModal: React.FC<PlantillaMakerModalProps> = ({
  isOpen,
  onClose,
  onSave,
  loading
}) => {
  const [nombrePlantilla, setNombrePlantilla] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [indicadores, setIndicadores] = useState<Indicador[]>([
    { id: '1', nombre: '', tipo: 'Numérico', eje_id: null }
  ])

  const tiposIndicador = [
    { key: 'Numérico', label: 'Numérico' },
    { key: 'Porcentaje', label: 'Porcentaje' },
    { key: 'Moneda', label: 'Moneda' },
    { key: 'Texto', label: 'Texto' }
  ]

  const agregarIndicador = () => {
    const nuevoId = (Math.max(...indicadores.map(i => parseInt(i.id)), 0) + 1).toString()
    setIndicadores([
      ...indicadores,
      { id: nuevoId, nombre: '', tipo: 'Numérico', eje_id: null }
    ])
  }

  const eliminarIndicador = (id: string) => {
    if (indicadores.length > 1) {
      setIndicadores(indicadores.filter(ind => ind.id !== id))
    }
  }

  const actualizarIndicador = (id: string, campo: keyof Indicador, valor: string | number | null) => {
    setIndicadores(indicadores.map(ind =>
      ind.id === id ? { ...ind, [campo]: valor } : ind
    ))
  }

  const handleGuardar = () => {
    if (!nombrePlantilla.trim()) {
      return
    }

    onSave(
      nombrePlantilla.trim(),
      descripcion.trim() || '',
      indicadores.map(ind => ({
        nombre: ind.nombre.trim(),
        tipo: ind.tipo,
        eje_id: ind.eje_id
      }))
    )

    // Reset form
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: '1', nombre: '', tipo: 'Numérico', eje_id: null }])
  }

  const handleCancelar = () => {
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: '1', nombre: '', tipo: 'Numérico', eje_id: null }])
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Creador de Plantillas</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Información General */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Información General</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre-plantilla">
                  Nombre de la Plantilla <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nombre-plantilla"
                  placeholder="Ej: Reporte Mensual de Ventas"
                  value={nombrePlantilla}
                  onChange={(e) => setNombrePlantilla(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  placeholder="Una breve descripción de para qué se utiliza esta plantilla."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border"></div>

          {/* Indicadores */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Indicadores</h3>
            <div className="space-y-3">
              {indicadores.map((indicador) => (
                <div
                  key={indicador.id}
                  className="flex items-end gap-3 p-4 bg-muted/50 rounded-lg"
                >
                  <div className="grid grid-cols-2 gap-3 flex-grow">
                    <div className="space-y-2">
                      <Label htmlFor={`nombre-${indicador.id}`}>Nombre</Label>
                      <Input
                        id={`nombre-${indicador.id}`}
                        placeholder="Ej: Ingresos"
                        value={indicador.nombre}
                        onChange={(e) => actualizarIndicador(indicador.id, 'nombre', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`tipo-${indicador.id}`}>Tipo</Label>
                      <Select
                        value={indicador.tipo}
                        onValueChange={(value) => actualizarIndicador(indicador.id, 'tipo', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          {tiposIndicador.map((tipo) => (
                            <SelectItem key={tipo.key} value={tipo.key}>
                              {tipo.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => eliminarIndicador(indicador.id)}
                    disabled={indicadores.length === 1}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Agregar Indicador */}
            <Button
              onClick={agregarIndicador}
              variant="outline"
              className="mt-4 w-full border-dashed"
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar Indicador
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancelar} disabled={loading}>
            Cancelar
          </Button>
          <Button onClick={handleGuardar} disabled={loading || !nombrePlantilla.trim()}>
            {loading ? 'Guardando...' : 'Guardar Plantilla'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
