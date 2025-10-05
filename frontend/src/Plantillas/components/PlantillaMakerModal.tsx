'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash2, X } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { fundacionesAPI } from '@/lib/api'
import { FundacionBeneficiaria } from '@/lib/database.types'

interface Indicador {
  id: string
  nombre: string
  tipo: string
  eje_id: number | null
}

interface PlantillaMakerModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (nombre: string, descripcion: string, indicadores: Array<{nombre: string, tipo: string, eje_id: number | null}>, fundacionesIds: number[]) => void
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
  const [fundaciones, setFundaciones] = useState<FundacionBeneficiaria[]>([])
  const [selectedFundaciones, setSelectedFundaciones] = useState<number[]>([])
  const [selectedFundacionId, setSelectedFundacionId] = useState<string>('')

  const tiposIndicador = [
    { key: 'Numérico', label: 'Numérico' },
    { key: 'Porcentaje', label: 'Porcentaje' },
    { key: 'Moneda', label: 'Moneda' },
    { key: 'Texto', label: 'Texto' }
  ]

  useEffect(() => {
    if (isOpen) {
      loadFundaciones()
    }
  }, [isOpen])

  const loadFundaciones = async () => {
    try {
      const { data, error } = await fundacionesAPI.getAll()
      if (error) throw error
      setFundaciones(data || [])
    } catch (error) {
      console.error('Error loading fundaciones:', error)
    }
  }

  const agregarFundacion = () => {
    if (!selectedFundacionId) return

    const fundacionId = parseInt(selectedFundacionId)
    if (!selectedFundaciones.includes(fundacionId)) {
      setSelectedFundaciones([...selectedFundaciones, fundacionId])
    }
    setSelectedFundacionId('')
  }

  const removerFundacion = (fundacionId: number) => {
    setSelectedFundaciones(selectedFundaciones.filter(id => id !== fundacionId))
  }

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
      })),
      selectedFundaciones
    )

    // Reset form
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: '1', nombre: '', tipo: 'Numérico', eje_id: null }])
    setSelectedFundaciones([])
    setSelectedFundacionId('')
  }

  const handleCancelar = () => {
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: '1', nombre: '', tipo: 'Numérico', eje_id: null }])
    setSelectedFundaciones([])
    setSelectedFundacionId('')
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

          {/* Fundaciones Beneficiarias */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Fundaciones Beneficiarias</h3>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Select value={selectedFundacionId} onValueChange={setSelectedFundacionId}>
                  <SelectTrigger className="flex-grow">
                    <SelectValue placeholder="Seleccionar fundación" />
                  </SelectTrigger>
                  <SelectContent>
                    {fundaciones
                      .filter(f => !selectedFundaciones.includes(f.id))
                      .map((fundacion) => (
                        <SelectItem key={fundacion.id} value={fundacion.id.toString()}>
                          {fundacion.nombre}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  onClick={agregarFundacion}
                  disabled={!selectedFundacionId}
                  variant="outline"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar
                </Button>
              </div>

              {/* Fundaciones seleccionadas */}
              {selectedFundaciones.length > 0 && (
                <div className="flex flex-wrap gap-2 p-4 bg-muted/30 rounded-lg">
                  {selectedFundaciones.map((fundacionId) => {
                    const fundacion = fundaciones.find(f => f.id === fundacionId)
                    return fundacion ? (
                      <Badge
                        key={fundacionId}
                        variant="secondary"
                        className="pr-1 gap-1"
                      >
                        {fundacion.nombre_corto || fundacion.nombre}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0 hover:bg-transparent"
                          onClick={() => removerFundacion(fundacionId)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ) : null
                  })}
                </div>
              )}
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
