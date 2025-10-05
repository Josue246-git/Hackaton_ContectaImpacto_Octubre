import { useState, useEffect } from 'react'
import { Plantilla } from '@/lib/database.types'
import { useSnack } from '@/shared/hooks/useSnack'
import { plantillasService, PlantillaWithRelations } from '../services/plantillas.service'

export const usePlantillas = () => {
  const [plantillas, setPlantillas] = useState<PlantillaWithRelations[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedPlantilla, setSelectedPlantilla] = useState<Plantilla | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const { enqueueSnack } = useSnack()

  useEffect(() => {
    loadPlantillas()
  }, [])

  const loadPlantillas = async () => {
    setLoading(true)
    try {
      const data = await plantillasService.getAll()
      setPlantillas(data)
    } catch (error) {
      enqueueSnack('Error al cargar plantillas', 'error')
      console.error('Error loading plantillas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setSelectedPlantilla(null)
    setIsCreateModalOpen(true)
  }

  const handleEdit = (plantilla: Plantilla) => {
    setSelectedPlantilla(plantilla)
    setIsEditModalOpen(true)
  }

  const handleDelete = (plantilla: Plantilla) => {
    setSelectedPlantilla(plantilla)
    setIsDeleteModalOpen(true)
  }

  const handleSavePlantilla = async (nombre: string, descripcion: string, items: Array<{nombre: string, tipo: string, eje_id: number | null}>, fundacionesIds: number[]) => {
    if (!nombre.trim()) {
      enqueueSnack('El nombre de la plantilla es requerido', 'error')
      return
    }

    // Filter valid items (those with name)
    const validItems = items.filter(item => item.nombre.trim() !== '')

    setLoading(true)
    try {
      await plantillasService.create({ nombre: nombre.trim(), descripcion: descripcion.trim() || null }, validItems, fundacionesIds)
      enqueueSnack('Plantilla creada correctamente', 'success')
      setIsCreateModalOpen(false)
      await loadPlantillas()
    } catch (error) {
      enqueueSnack('Error al guardar la plantilla', 'error')
      console.error('Error saving plantilla:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdatePlantilla = async (nombre: string, descripcion: string) => {
    if (!selectedPlantilla) return

    setLoading(true)
    try {
      await plantillasService.update(selectedPlantilla.id, { nombre, descripcion })
      enqueueSnack('Plantilla actualizada correctamente', 'success')
      setIsEditModalOpen(false)
      await loadPlantillas()
    } catch (error) {
      enqueueSnack('Error al actualizar la plantilla', 'error')
      console.error('Error updating plantilla:', error)
    } finally {
      setLoading(false)
    }
  }

  const confirmDelete = async () => {
    if (!selectedPlantilla) return

    setLoading(true)
    try {
      await plantillasService.delete(selectedPlantilla.id)
      enqueueSnack('Plantilla eliminada correctamente', 'success')
      setIsDeleteModalOpen(false)
      await loadPlantillas()
    } catch (error) {
      enqueueSnack('Error al eliminar la plantilla', 'error')
      console.error('Error deleting plantilla:', error)
    } finally {
      setLoading(false)
    }
  }

  return {
    plantillas,
    loading,
    selectedPlantilla,
    isCreateModalOpen,
    setIsCreateModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    handleCreate,
    handleEdit,
    handleDelete,
    handleSavePlantilla,
    handleUpdatePlantilla,
    confirmDelete
  }
}
