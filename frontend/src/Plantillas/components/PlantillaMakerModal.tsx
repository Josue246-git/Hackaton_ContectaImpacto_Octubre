'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash2, X } from 'lucide-react'
import { FormulaBuilder } from './FormulaBuilder'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { fundacionesAPI, ejesAPI } from '@/lib/api'
import { FundacionBeneficiaria, Eje } from '@/lib/database.types'
import { PlantillaWithRelations } from '../services/plantillas.service'

interface Indicador {
  id: string
  nombre: string
  tipo: string
  eje_id: number | null
  unidad: string
  objetivo: number | null
  formula: string | null
}

interface PlantillaMakerModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (nombre: string, descripcion: string, indicadores: Array<{nombre: string, tipo: string, eje_id: number | null, unidad: string, objetivo: number | null, formula: string | null}>, fundacionesIds: number[]) => void
  loading: boolean
  plantillaToClone?: PlantillaWithRelations | null
}

export const PlantillaMakerModal: React.FC<PlantillaMakerModalProps> = ({
  isOpen,
  onClose,
  onSave,
  loading,
  plantillaToClone
}) => {
  const [nombrePlantilla, setNombrePlantilla] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [indicadores, setIndicadores] = useState<Indicador[]>([
    { id: '1', nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null }
  ])
  const [fundaciones, setFundaciones] = useState<FundacionBeneficiaria[]>([])
  const [selectedFundaciones, setSelectedFundaciones] = useState<number[]>([])
  const [selectedFundacionId, setSelectedFundacionId] = useState<string>('')
  const [ejes, setEjes] = useState<Eje[]>([])

  const tiposIndicador = [
    { key: 'number', label: 'Numérico' },
    { key: 'text', label: 'Texto' },
    { key: 'calculated', label: 'Calculado' }
  ]

  const unidadesDisponibles = [
    { key: 'none', label: 'Sin unidad' },
    { key: '#', label: '#' },
    { key: 'kg', label: 'kg' },
    { key: '%', label: '%' }
  ]

  useEffect(() => {
    if (isOpen) {
      loadFundaciones()
      loadEjes()

      // Si hay una plantilla para clonar, cargar sus datos
      if (plantillaToClone) {
        setNombrePlantilla(`${plantillaToClone.nombre} (Copia)`)
        setDescripcion(plantillaToClone.descripcion || '')

        // Cargar indicadores
        const items = plantillaToClone.PlantillaItem?.map((item, index) => ({
          id: (index + 1).toString(),
          nombre: item.nombre,
          tipo: item.tipo,
          eje_id: item.eje_id,
          unidad: item.unidad || 'none',
          objetivo: item.objetivo || null,
          formula: item.formula || null
        })) || []
        setIndicadores(items.length > 0 ? items : [{ id: '1', nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null }])

        // Cargar fundaciones
        const fundacionesIds = plantillaToClone.PlantillaFundacionBeneficiaria?.map(rel => rel.id_fundacion_beneficiaria) || []
        setSelectedFundaciones(fundacionesIds)
      }
    }
  }, [isOpen, plantillaToClone])

  const loadFundaciones = async () => {
    try {
      const { data, error } = await fundacionesAPI.getAll()
      if (error) throw error
      setFundaciones(data || [])
    } catch (error) {
      console.error('Error loading fundaciones:', error)
    }
  }

  const loadEjes = async () => {
    try {
      const { data, error } = await ejesAPI.getAll()
      if (error) throw error
      setEjes(data || [])
    } catch (error) {
      console.error('Error loading ejes:', error)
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
      { id: nuevoId, nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null }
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
        eje_id: ind.eje_id,
        unidad: ind.unidad === 'none' ? '' : ind.unidad,
        objetivo: ind.objetivo,
        formula: ind.formula
      })),
      selectedFundaciones
    )

    // Reset form
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: '1', nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null }])
    setSelectedFundaciones([])
    setSelectedFundacionId('')
  }

  const handleCancelar = () => {
    setNombrePlantilla('')
    setDescripcion('')
    setIndicadores([{ id: '1', nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null }])
    setSelectedFundaciones([])
    setSelectedFundacionId('')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {plantillaToClone ? 'Clonar Plantilla' : 'Creador de Plantillas'}
          </DialogTitle>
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
                  <div className="flex-grow space-y-3">
                    <div className="grid grid-cols-1 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor={`nombre-${indicador.id}`}>Nombre</Label>
                        <Input
                          id={`nombre-${indicador.id}`}
                          placeholder="Ej: Ingresos"
                          value={indicador.nombre}
                          onChange={(e) => actualizarIndicador(indicador.id, 'nombre', e.target.value)}
                        />
                      </div>
                    </div>
                    {indicador.tipo === 'calculated' && (
                      <div className="space-y-2 pt-2 border-t border-border">
                        <Label>Fórmula</Label>
                        <FormulaBuilder
                          indicadores={indicadores.filter(ind => ind.tipo === 'number').map(ind => ({ id: ind.id, nombre: ind.nombre }))}
                          value={indicador.formula}
                          onChange={(formula) => actualizarIndicador(indicador.id, 'formula', formula)}
                          currentIndicadorId={indicador.id}
                        />
                      </div>
                    )}
                    <div className="grid grid-cols-4 gap-3">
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
                      <div className="space-y-2">
                        <Label htmlFor={`unidad-${indicador.id}`}>Unidad</Label>
                        <Select
                          value={indicador.unidad}
                          onValueChange={(value) => actualizarIndicador(indicador.id, 'unidad', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar unidad" />
                          </SelectTrigger>
                          <SelectContent>
                            {unidadesDisponibles.map((unidad) => (
                              <SelectItem key={unidad.key} value={unidad.key}>
                                {unidad.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`eje-${indicador.id}`}>Eje</Label>
                        <Select
                          value={indicador.eje_id?.toString() || 'none'}
                          onValueChange={(value) => actualizarIndicador(indicador.id, 'eje_id', value === 'none' ? null : parseInt(value))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar eje" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">Sin eje</SelectItem>
                            {ejes.map((eje) => (
                              <SelectItem key={eje.id} value={eje.id.toString()}>
                                {eje.descripcion}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {indicador.tipo !== 'text' && (
                        <div className="space-y-2">
                          <Label htmlFor={`objetivo-${indicador.id}`}>Objetivo</Label>
                          <Input
                            id={`objetivo-${indicador.id}`}
                            type="text"
                            placeholder="Ej: 100"
                            value={indicador.objetivo?.toLocaleString('es-ES') || ''}
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, '')
                              actualizarIndicador(indicador.id, 'objetivo', value ? parseInt(value) : null)
                            }}
                          />
                        </div>
                      )}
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
