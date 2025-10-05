import { useState, useEffect } from 'react'
import { FundacionBeneficiaria } from '@/lib/database.types'
import { useSnack } from '@/shared/hooks/useSnack'
import { fundacionesService } from '../services/fundaciones.service'

export const useFundaciones = () => {
  const [fundaciones, setFundaciones] = useState<FundacionBeneficiaria[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedFundacion, setSelectedFundacion] = useState<FundacionBeneficiaria | null>(null)
  const [formData, setFormData] = useState({
    nombre: '',
    nombre_corto: ''
  })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const { enqueueSnack } = useSnack()

  useEffect(() => {
    loadFundaciones()
  }, [])

  const loadFundaciones = async () => {
    setLoading(true)
    try {
      const data = await fundacionesService.getAll()
      setFundaciones(data)
    } catch (error) {
      enqueueSnack('Error al cargar fundaciones', 'error')
      console.error('Error loading fundaciones:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setSelectedFundacion(null)
    setFormData({ nombre: '', nombre_corto: '' })
    setIsModalOpen(true)
  }

  const handleEdit = (fundacion: FundacionBeneficiaria) => {
    setSelectedFundacion(fundacion)
    setFormData({
      nombre: fundacion.nombre,
      nombre_corto: fundacion.nombre_corto || ''
    })
    setIsModalOpen(true)
  }

  const handleDelete = (fundacion: FundacionBeneficiaria) => {
    setSelectedFundacion(fundacion)
    setIsDeleteModalOpen(true)
  }

  const handleSubmit = async () => {
    if (!formData.nombre.trim()) {
      enqueueSnack('El nombre es requerido', 'error')
      return
    }

    setLoading(true)
    try {
      if (selectedFundacion) {
        await fundacionesService.update(selectedFundacion.id, {
          nombre: formData.nombre.trim(),
          nombre_corto: formData.nombre_corto.trim() || null
        })
        enqueueSnack('Fundación actualizada correctamente', 'success')
      } else {
        await fundacionesService.create({
          nombre: formData.nombre.trim(),
          nombre_corto: formData.nombre_corto.trim() || null
        })
        enqueueSnack('Fundación creada correctamente', 'success')
      }
      setIsModalOpen(false)
      await loadFundaciones()
    } catch (error) {
      enqueueSnack('Error al guardar la fundación', 'error')
      console.error('Error saving fundacion:', error)
    } finally {
      setLoading(false)
    }
  }

  const confirmDelete = async () => {
    if (!selectedFundacion) return

    setLoading(true)
    try {
      await fundacionesService.delete(selectedFundacion.id)
      enqueueSnack('Fundación eliminada correctamente', 'success')
      setIsDeleteModalOpen(false)
      await loadFundaciones()
    } catch (error) {
      enqueueSnack('Error al eliminar la fundación', 'error')
      console.error('Error deleting fundacion:', error)
    } finally {
      setLoading(false)
    }
  }

  return {
    fundaciones,
    loading,
    selectedFundacion,
    formData,
    setFormData,
    isModalOpen,
    setIsModalOpen,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    handleCreate,
    handleEdit,
    handleDelete,
    handleSubmit,
    confirmDelete
  }
}
