'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { Pagination } from '@/components/ui/pagination'
import {
  Plus,
  Trash2,
  Edit,
  Search,
  Building2
} from 'lucide-react'
import { fundacionesAPI } from '@/lib/api'
import { FundacionBeneficiaria } from '@/lib/database.types'
import { useSnack } from '@/shared/hooks/useSnack'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const FundacionesPage = () => {
  const [fundaciones, setFundaciones] = useState<FundacionBeneficiaria[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFundacion, setSelectedFundacion] = useState<FundacionBeneficiaria | null>(null)
  const [formData, setFormData] = useState({
    nombre: '',
    nombre_corto: ''
  })
  const [page, setPage] = useState(1)
  const rowsPerPage = 10
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const { showSnack } = useSnack()

  const filteredFundaciones = fundaciones.filter(fundacion =>
    fundacion.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (fundacion.nombre_corto && fundacion.nombre_corto.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const pages = Math.ceil(filteredFundaciones.length / rowsPerPage)
  const items = filteredFundaciones.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  useEffect(() => {
    loadFundaciones()
  }, [])

  const loadFundaciones = async () => {
    setLoading(true)
    try {
      const { data, error } = await fundacionesAPI.getAll()
      if (error) throw error
      setFundaciones(data || [])
    } catch (error) {
      showSnack('Error al cargar fundaciones', 'error')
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
      showSnack('El nombre es requerido', 'error')
      return
    }

    setLoading(true)
    try {
      if (selectedFundacion) {
        // Update
        const { error } = await fundacionesAPI.update(selectedFundacion.id, {
          nombre: formData.nombre.trim(),
          nombre_corto: formData.nombre_corto.trim() || null
        })
        if (error) throw error
        showSnack('Fundación actualizada correctamente', 'success')
      } else {
        // Create
        const { error } = await fundacionesAPI.create({
          nombre: formData.nombre.trim(),
          nombre_corto: formData.nombre_corto.trim() || null
        })
        if (error) throw error
        showSnack('Fundación creada correctamente', 'success')
      }
      setIsModalOpen(false)
      loadFundaciones()
    } catch (error) {
      showSnack('Error al guardar la fundación', 'error')
      console.error('Error saving fundacion:', error)
    } finally {
      setLoading(false)
    }
  }

  const confirmDelete = async () => {
    if (!selectedFundacion) return

    setLoading(true)
    try {
      const { error } = await fundacionesAPI.delete(selectedFundacion.id)
      if (error) throw error
      showSnack('Fundación eliminada correctamente', 'success')
      setIsDeleteModalOpen(false)
      loadFundaciones()
    } catch (error) {
      showSnack('Error al eliminar la fundación', 'error')
      console.error('Error deleting fundacion:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <TooltipProvider>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Fundaciones Beneficiarias</h1>
              <p className="text-foreground-600">Gestiona las fundaciones beneficiarias del sistema</p>
            </div>
          </div>
          <Button
            onClick={handleCreate}
          >
            <Plus className="w-4 h-4 mr-2" />
            Nueva Fundación
          </Button>
        </div>

      {/* Search */}
      <Card>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar fundaciones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Nombre Corto</TableHead>
                <TableHead>Fecha de Creación</TableHead>
                <TableHead className="text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No hay fundaciones registradas
                  </TableCell>
                </TableRow>
              ) : (
                items.map((fundacion) => (
                  <TableRow key={fundacion.id}>
                    <TableCell>
                      <code className="bg-muted px-2 py-1 rounded text-sm">
                        {fundacion.id}
                      </code>
                    </TableCell>
                    <TableCell className="font-medium">{fundacion.nombre}</TableCell>
                    <TableCell>
                      {fundacion.nombre_corto ? (
                        <code className="bg-secondary/20 px-2 py-1 rounded text-sm">
                          {fundacion.nombre_corto}
                        </code>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(fundacion.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex justify-center gap-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(fundacion)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Editar</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(fundacion)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Eliminar</TooltipContent>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex justify-center mt-6">
              <Pagination
                total={pages}
                page={page}
                onChange={setPage}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{selectedFundacion ? 'Editar Fundación' : 'Nueva Fundación'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="nombre" className="text-sm font-medium">
                Nombre <span className="text-red-500">*</span>
              </label>
              <Input
                id="nombre"
                placeholder="Ingrese el nombre de la fundación"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="nombre_corto" className="text-sm font-medium">
                Nombre Corto (Opcional)
              </label>
              <Input
                id="nombre_corto"
                placeholder="Ingrese un nombre corto o abreviatura"
                value={formData.nombre_corto}
                onChange={(e) => setFormData({ ...formData, nombre_corto: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? 'Guardando...' : (selectedFundacion ? 'Actualizar' : 'Crear')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Modal */}
      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-destructive">Confirmar Eliminación</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar la fundación
              <span className="font-bold"> {selectedFundacion?.nombre}</span>?
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={loading}>
              {loading ? 'Eliminando...' : 'Eliminar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </TooltipProvider>
  )
}

export default FundacionesPage