import React from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

interface FundacionesSearchProps {
  searchTerm: string
  onSearchChange: (value: string) => void
}

export const FundacionesSearch: React.FC<FundacionesSearchProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <Card>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Buscar fundaciones..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>
    </Card>
  )
}
