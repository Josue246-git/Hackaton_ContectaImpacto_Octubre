import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Building2 } from 'lucide-react'

interface FundacionesHeaderProps {
  onCreateClick: () => void
}

export const FundacionesHeader: React.FC<FundacionesHeaderProps> = ({ onCreateClick }) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Building2 className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Fundaciones Beneficiarias</h1>
          <p className="text-foreground-600">Gestiona las fundaciones beneficiarias del sistema</p>
        </div>
      </div>
      <Button onClick={onCreateClick}>
        <Plus className="w-4 h-4 mr-2" />
        Nueva Fundación
      </Button>
    </div>
  )
}
