import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, FileText } from 'lucide-react'

interface PlantillasHeaderProps {
  onCreateClick: () => void
}

export const PlantillasHeader: React.FC<PlantillasHeaderProps> = ({ onCreateClick }) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <FileText className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Plantillas</h1>
          <p className="text-foreground-600">Gestiona las plantillas de indicadores del sistema</p>
        </div>
      </div>
      <Button onClick={onCreateClick}>
        <Plus className="w-4 h-4 mr-2" />
        Nueva Plantilla
      </Button>
    </div>
  )
}
