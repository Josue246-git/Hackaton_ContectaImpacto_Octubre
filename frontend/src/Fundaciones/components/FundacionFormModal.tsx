import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { FundacionBeneficiaria } from '@/lib/database.types'

interface FundacionFormModalProps {
  isOpen: boolean
  onClose: () => void
  selectedFundacion: FundacionBeneficiaria | null
  formData: {
    nombre: string
    nombre_corto: string
  }
  onFormDataChange: (formData: { nombre: string; nombre_corto: string }) => void
  onSubmit: () => void
  loading: boolean
}

export const FundacionFormModal: React.FC<FundacionFormModalProps> = ({
  isOpen,
  onClose,
  selectedFundacion,
  formData,
  onFormDataChange,
  onSubmit,
  loading
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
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
              onChange={(e) => onFormDataChange({ ...formData, nombre: e.target.value })}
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
              onChange={(e) => onFormDataChange({ ...formData, nombre_corto: e.target.value })}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={onSubmit} disabled={loading}>
            {loading ? 'Guardando...' : (selectedFundacion ? 'Actualizar' : 'Crear')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
