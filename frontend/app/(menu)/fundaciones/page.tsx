'use client'

import React, { useState, useEffect } from 'react'
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Tooltip,
  Snippet,
  Pagination
} from '@heroui/react'
import {
  Plus,
  Trash2,
  Edit,
  Search,
  Building2
} from 'lucide-react'
import { fundacionesAPI } from '@/lib/api'
import { FundacionBeneficiaria } from '@/lib/database.types'
import { useSnack } from '@/src/shared/hooks/useSnack'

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

  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure()
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure()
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
    onOpen()
  }

  const handleEdit = (fundacion: FundacionBeneficiaria) => {
    setSelectedFundacion(fundacion)
    setFormData({
      nombre: fundacion.nombre,
      nombre_corto: fundacion.nombre_corto || ''
    })
    onOpen()
  }

  const handleDelete = (fundacion: FundacionBeneficiaria) => {
    setSelectedFundacion(fundacion)
    onDeleteOpen()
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
      onClose()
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
      onDeleteOpenChange()
      loadFundaciones()
    } catch (error) {
      showSnack('Error al eliminar la fundación', 'error')
      console.error('Error deleting fundacion:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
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
          color="primary"
          startContent={<Plus className="w-4 h-4" />}
          onPress={handleCreate}
        >
          Nueva Fundación
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardBody>
          <Input
            placeholder="Buscar fundaciones..."
            startContent={<Search className="w-4 h-4 text-foreground-400" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            variant="bordered"
            size="lg"
          />
        </CardBody>
      </Card>

      {/* Table */}
      <Card>
        <CardBody>
          <Table aria-label="Tabla de fundaciones">
            <TableHeader>
              <TableColumn>ID</TableColumn>
              <TableColumn>Nombre</TableColumn>
              <TableColumn>Nombre Corto</TableColumn>
              <TableColumn>Fecha de Creación</TableColumn>
              <TableColumn className="text-center">Acciones</TableColumn>
            </TableHeader>
            <TableBody emptyContent="No hay fundaciones registradas">
              {items.map((fundacion) => (
                <TableRow key={fundacion.id}>
                  <TableCell>
                    <Snippet variant="flat" size="sm">
                      {fundacion.id}
                    </Snippet>
                  </TableCell>
                  <TableCell className="font-medium">{fundacion.nombre}</TableCell>
                  <TableCell>
                    {fundacion.nombre_corto ? (
                      <Snippet variant="flat" size="sm" color="secondary">
                        {fundacion.nombre_corto}
                      </Snippet>
                    ) : (
                      <span className="text-foreground-400">—</span>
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
                      <Tooltip content="Editar">
                        <Button
                          isIconOnly
                          size="sm"
                          variant="light"
                          color="primary"
                          onPress={() => handleEdit(fundacion)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Tooltip>
                      <Tooltip content="Eliminar" color="danger">
                        <Button
                          isIconOnly
                          size="sm"
                          variant="light"
                          color="danger"
                          onPress={() => handleDelete(fundacion)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {pages > 1 && (
            <div className="flex justify-center mt-6">
              <Pagination
                total={pages}
                page={page}
                onChange={setPage}
                color="primary"
                variant="bordered"
              />
            </div>
          )}
        </CardBody>
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size="2xl"
        backdrop="blur"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {selectedFundacion ? 'Editar Fundación' : 'Nueva Fundación'}
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Nombre"
                    placeholder="Ingrese el nombre de la fundación"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    variant="bordered"
                    isRequired
                  />
                  <Input
                    label="Nombre Corto (Opcional)"
                    placeholder="Ingrese un nombre corto o abreviatura"
                    value={formData.nombre_corto}
                    onChange={(e) => setFormData({ ...formData, nombre_corto: e.target.value })}
                    variant="bordered"
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button
                  variant="light"
                  onPress={onClose}
                >
                  Cancelar
                </Button>
                <Button
                  color="primary"
                  onPress={handleSubmit}
                  isLoading={loading}
                >
                  {selectedFundacion ? 'Actualizar' : 'Crear'}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={isDeleteOpen}
        onOpenChange={onDeleteOpenChange}
        size="md"
        backdrop="blur"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 text-danger">
                Confirmar Eliminación
              </ModalHeader>
              <ModalBody>
                <p>
                  ¿Está seguro que desea eliminar la fundación
                  <span className="font-bold"> {selectedFundacion?.nombre}</span>?
                  Esta acción no se puede deshacer.
                </p>
              </ModalBody>
              <ModalFooter>
                <Button
                  variant="light"
                  onPress={onClose}
                >
                  Cancelar
                </Button>
                <Button
                  color="danger"
                  onPress={confirmDelete}
                  isLoading={loading}
                >
                  Eliminar
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}

export default FundacionesPage