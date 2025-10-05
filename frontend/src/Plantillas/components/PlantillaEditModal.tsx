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
import { fundacionesAPI, plantillaItemsAPI, plantillaFundacionAPI, ejesAPI } from '@/lib/api'
import { FundacionBeneficiaria, Eje } from '@/lib/database.types'
import { PlantillaWithRelations } from '../services/plantillas.service'
import { useSnack } from '@/shared/hooks/useSnack'

interface Indicador {
  id: string | number
  nombre: string
  tipo: string
  eje_id: number | null
  unidad: string
  objetivo: number | null
  formula: string | null
  isNew?: boolean
}

interface PlantillaEditModalProps {
  isOpen: boolean
  onClose: () => void
  plantilla: PlantillaWithRelations | null
  onSave: (nombre: string, descripcion: string) => void
  loading: boolean
}

export const PlantillaEditModal: React.FC<PlantillaEditModalProps> = ({
  isOpen,
  onClose,
  plantilla,
  onSave,
  loading
}) => {
  const { enqueueSnack } = useSnack()
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [indicadores, setIndicadores] = useState<Indicador[]>([])
  const [fundaciones, setFundaciones] = useState<FundacionBeneficiaria[]>([])
  const [selectedFundaciones, setSelectedFundaciones] = useState<number[]>([])
  const [selectedFundacionId, setSelectedFundacionId] = useState<string>('')
  const [indicadoresEliminados, setIndicadoresEliminados] = useState<number[]>([])
  const [fundacionesEliminadas, setFundacionesEliminadas] = useState<number[]>([])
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
    if (plantilla && isOpen) {
      setNombre(plantilla.nombre)
      setDescripcion(plantilla.descripcion || '')

      // Cargar indicadores existentes
      const items = plantilla.PlantillaItem?.map(item => ({
        id: item.id,
        nombre: item.nombre,
        tipo: item.tipo,
        eje_id: item.eje_id,
        unidad: item.unidad || 'none',
        objetivo: item.objetivo || null,
        formula: item.formula || null,
        isNew: false
      })) || []
      setIndicadores(items.length > 0 ? items : [{ id: 'new-1', nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null, isNew: true }])

      // Cargar fundaciones asignadas
      const fundacionesIds = plantilla.PlantillaFundacionBeneficiaria?.map(rel => rel.id_fundacion_beneficiaria) || []
      setSelectedFundaciones(fundacionesIds)

      loadFundaciones()
      loadEjes()
    } else if (!isOpen) {
      resetForm()
    }
  }, [plantilla, isOpen])

  const resetForm = () => {
    setNombre('')
    setDescripcion('')
    setIndicadores([])
    setSelectedFundaciones([])
    setSelectedFundacionId('')
    setIndicadoresEliminados([])
    setFundacionesEliminadas([])
  }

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
    // Si es una fundación existente, marcarla para eliminar
    if (plantilla?.PlantillaFundacionBeneficiaria?.some(rel => rel.id_fundacion_beneficiaria === fundacionId)) {
      setFundacionesEliminadas([...fundacionesEliminadas, fundacionId])
    }
  }

  const agregarIndicador = () => {
    const nuevoId = `new-${Date.now()}`
    setIndicadores([
      ...indicadores,
      { id: nuevoId, nombre: '', tipo: 'number', eje_id: null, unidad: 'none', objetivo: null, formula: null, isNew: true }
    ])
  }

  const eliminarIndicador = (id: string | number) => {
    if (indicadores.length > 1) {
      setIndicadores(indicadores.filter(ind => ind.id !== id))
      // Si es un indicador existente, marcarlo para eliminar
      if (typeof id === 'number') {
        setIndicadoresEliminados([...indicadoresEliminados, id])
      }
    }
  }

  const actualizarIndicador = (id: string | number, campo: keyof Indicador, valor: string | number | null) => {
    setIndicadores(indicadores.map(ind =>
      ind.id === id ? { ...ind, [campo]: valor } : ind
    ))
  }

  const handleSave = async () => {
    if (!nombre.trim() || !plantilla) return

    try {
      // 1. Actualizar información básica de la plantilla
      await onSave(nombre.trim(), descripcion.trim() || '')

      // 2. Eliminar indicadores marcados
      for (const indicadorId of indicadoresEliminados) {
        await plantillaItemsAPI.delete(indicadorId)
      }

      // 3. Actualizar y crear indicadores
      for (const indicador of indicadores) {
        if (!indicador.nombre.trim()) continue

        if (indicador.isNew || typeof indicador.id === 'string') {
          // Crear nuevo indicador
          await plantillaItemsAPI.create({
            id_plantilla: plantilla.id,
            nombre: indicador.nombre.trim(),
            tipo: indicador.tipo,
            eje_id: indicador.eje_id,
            descripcion: null,
            unidad: indicador.unidad === 'none' ? null : indicador.unidad,
            objetivo: indicador.objetivo,
            formula: indicador.formula?.trim() || null
          })
        } else {
          // Actualizar indicador existente
          await plantillaItemsAPI.update(indicador.id as number, {
            nombre: indicador.nombre.trim(),
            tipo: indicador.tipo,
            eje_id: indicador.eje_id,
            unidad: indicador.unidad === 'none' ? null : indicador.unidad,
            objetivo: indicador.objetivo,
            formula: indicador.formula?.trim() || null
          })
        }
      }

      // 4. Gestionar fundaciones
      const fundacionesOriginales = plantilla.PlantillaFundacionBeneficiaria?.map(rel => rel.id_fundacion_beneficiaria) || []
      const fundacionesNuevas = selectedFundaciones.filter(id => !fundacionesOriginales.includes(id))
      const fundacionesParaEliminar = fundacionesOriginales.filter(id => !selectedFundaciones.includes(id))

      // Eliminar asignaciones de fundaciones
      for (const fundacionId of fundacionesParaEliminar) {
        await plantillaFundacionAPI.delete(plantilla.id, fundacionId)
      }

      // Agregar nuevas asignaciones de fundaciones
      for (const fundacionId of fundacionesNuevas) {
        await plantillaFundacionAPI.create({
          id_plantilla: plantilla.id,
          id_fundacion_beneficiaria: fundacionId
        })
      }

      onClose()
    } catch (error) {
      console.error('Error updating plantilla:', error)
      enqueueSnack('Error al actualizar la plantilla', 'error')
    }
  }

  const handleCancelar = () => {
    resetForm()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Editar Plantilla</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Información General */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Información General</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">
                  Nombre de la Plantilla <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nombre"
                  placeholder="Ej: Reporte Mensual de Ventas"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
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
                          indicadores={indicadores.filter(ind => ind.tipo === 'number').map(ind => ({ id: ind.id.toString(), nombre: ind.nombre }))}
                          value={indicador.formula}
                          onChange={(formula) => actualizarIndicador(indicador.id, 'formula', formula)}
                          currentIndicadorId={indicador.id.toString()}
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
          <Button onClick={handleSave} disabled={loading || !nombre.trim()}>
            {loading ? 'Guardando...' : 'Actualizar Plantilla'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
