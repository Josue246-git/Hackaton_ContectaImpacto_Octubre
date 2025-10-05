import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Plantilla } from '@/lib/database.types'

interface PlantillaEditModalProps {
  isOpen: boolean
  onClose: () => void
  plantilla: Plantilla | null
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
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')

  useEffect(() => {
    if (plantilla && isOpen) {
      setNombre(plantilla.nombre)
      setDescripcion(plantilla.descripcion || '')
    } else if (!isOpen) {
      setNombre('')
      setDescripcion('')
    }
  }, [plantilla, isOpen])

  const handleSave = () => {
    if (!nombre.trim()) return
    onSave(nombre.trim(), descripcion.trim())
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Editar Plantilla</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">
              Nombre <span className="text-red-500">*</span>
            </Label>
            <Input
              id="nombre"
              placeholder="Ingrese el nombre de la plantilla"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              placeholder="Ingrese una descripción (opcional)"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={loading || !nombre.trim()}>
            {loading ? 'Guardando...' : 'Actualizar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
