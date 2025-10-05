'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Edit, Trash2 } from 'lucide-react'
import { plantillasService, PlantillaWithRelations } from './services/plantillas.service'
import { useSnack } from '@/shared/hooks/useSnack'
import { PlantillaEditModal } from './components/PlantillaEditModal'
import { DeleteConfirmModal } from './components/DeleteConfirmModal'

interface PlantillaDetalleProps {
  id: number
}

export const PlantillaDetalle: React.FC<PlantillaDetalleProps> = ({ id }) => {
  const router = useRouter()
  const { enqueueSnack } = useSnack()
  const [plantilla, setPlantilla] = useState<PlantillaWithRelations | null>(null)
  const [loading, setLoading] = useState(true)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  useEffect(() => {
    loadPlantilla()
  }, [id])

  const loadPlantilla = async () => {
    setLoading(true)
    try {
      const data = await plantillasService.getById(id)
      if (!data) {
        enqueueSnack('Plantilla no encontrada', 'error')
        router.push('/plantillas')
        return
      }
      setPlantilla(data)
    } catch (error) {
      enqueueSnack('Error al cargar la plantilla', 'error')
      console.error('Error loading plantilla:', error)
      router.push('/plantillas')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (nombre: string, descripcion: string) => {
    if (!plantilla) return

    setLoading(true)
    try {
      await plantillasService.update(plantilla.id, { nombre, descripcion })
      enqueueSnack('Plantilla actualizada correctamente', 'success')
      setIsEditModalOpen(false)
      await loadPlantilla()
    } catch (error) {
      enqueueSnack('Error al actualizar la plantilla', 'error')
      console.error('Error updating plantilla:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!plantilla) return

    setLoading(true)
    try {
      await plantillasService.delete(plantilla.id)
      enqueueSnack('Plantilla eliminada correctamente', 'success')
      setIsDeleteModalOpen(false)
      router.push('/plantillas')
    } catch (error) {
      enqueueSnack('Error al eliminar la plantilla', 'error')
      console.error('Error deleting plantilla:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!plantilla) {
    return null
  }

  return (
    <div className="container mx-auto py-6 px-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.push('/plantillas')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{plantilla.nombre}</h1>
            {plantilla.descripcion && (
              <p className="text-muted-foreground mt-1">{plantilla.descripcion}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
          <Button variant="destructive" onClick={() => setIsDeleteModalOpen(true)}>
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar
          </Button>
        </div>
      </div>

      {/* Información general */}
      <Card>
        <CardHeader>
          <CardTitle>Información General</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Fecha de Creación</label>
            <p className="mt-1">
              {new Date(plantilla.created_at).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Fundaciones Asignadas</label>
            <div className="mt-2">
              {plantilla.PlantillaFundacionBeneficiaria && plantilla.PlantillaFundacionBeneficiaria.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {plantilla.PlantillaFundacionBeneficiaria.map((relacion) => (
                    <Badge
                      key={relacion.id_fundacion_beneficiaria}
                      variant="secondary"
                      className="text-sm"
                    >
                      {relacion.FundacionBeneficiaria.nombre_corto || relacion.FundacionBeneficiaria.nombre}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">Sin asignaciones</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Indicadores */}
      <Card>
        <CardHeader>
          <CardTitle>Indicadores</CardTitle>
        </CardHeader>
        <CardContent>
          {plantilla.PlantillaItem && plantilla.PlantillaItem.length > 0 ? (
            <div className="space-y-4">
              {plantilla.PlantillaItem.map((item, index) => {
                // Parse formula to display it visually
                const formulaElements: Array<{type: 'indicator' | 'operator' | 'parenthesis', value: string}> = []
                if (item.tipo === 'calculated' && item.formula) {
                  const regex = /"[^"]+"|[+\-*/()]/g
                  const matches = item.formula.matchAll(regex)

                  for (const match of matches) {
                    const val = match[0].trim()
                    if (!val) continue

                    if (val === '(' || val === ')') {
                      formulaElements.push({ type: 'parenthesis', value: val })
                    } else if (['+', '-', '*', '/'].includes(val)) {
                      formulaElements.push({ type: 'operator', value: val })
                    } else if (val.startsWith('"') && val.endsWith('"')) {
                      const name = val.slice(1, -1)
                      formulaElements.push({ type: 'indicator', value: name })
                    }
                  }
                }

                const getOperatorLabel = (op: string) => {
                  const operators: Record<string, string> = { '+': '+', '-': '-', '*': '×', '/': '÷' }
                  return operators[op] || op
                }

                return (
                  <div key={item.id} className="border-l-4 border-primary pl-4 py-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                          <h3 className="font-medium text-lg">
                            {item.nombre}
                            {item.unidad && (
                              <span className="ml-2 text-muted-foreground">({item.unidad})</span>
                            )}
                          </h3>
                        </div>
                        <div className="mt-2 flex gap-2">
                          <Badge variant="outline" className="text-xs">
                            Tipo: {item.tipo === 'number' ? 'Numérico' : item.tipo === 'text' ? 'Texto' : item.tipo === 'calculated' ? 'Calculado' : item.tipo}
                          </Badge>
                          {item.Eje && (
                            <Badge variant="secondary" className="text-xs">
                              Eje: {item.Eje.descripcion}
                            </Badge>
                          )}
                          {item.objetivo && (
                            <Badge variant="outline" className="text-xs">
                              Objetivo: {item.objetivo.toLocaleString('es-ES')}
                            </Badge>
                          )}
                        </div>
                        {item.tipo === 'calculated' && formulaElements.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <p className="text-sm font-medium text-muted-foreground mb-2">Fórmula:</p>
                            <div className="flex flex-wrap gap-2 p-3 bg-muted/30 rounded-lg">
                              {formulaElements.map((element, idx) => (
                                <Badge
                                  key={idx}
                                  variant={element.type === 'indicator' ? 'secondary' : element.type === 'parenthesis' ? 'default' : 'outline'}
                                >
                                  {element.type === 'operator' ? getOperatorLabel(element.value) : element.value}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No hay indicadores registrados
            </p>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      {plantilla && (
        <>
          <PlantillaEditModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            onSave={handleUpdate}
            plantilla={plantilla}
            loading={loading}
          />
          <DeleteConfirmModal
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onConfirm={handleDelete}
            plantillaNombre={plantilla.nombre}
          />
        </>
      )}
    </div>
  )
}
