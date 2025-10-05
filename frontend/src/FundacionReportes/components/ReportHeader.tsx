import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Save, Download } from 'lucide-react'

interface ReportHeaderProps {
  year: string
  organization: string
  hasChanges: boolean
  onYearChange: (year: string) => void
  onSave: () => void
  onExport: () => void
}

export const ReportHeader: React.FC<ReportHeaderProps> = ({
  year,
  organization,
  hasChanges,
  onYearChange,
  onSave,
  onExport
}) => {
  return (
    <div className="flex items-center justify-between bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-200">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Reporte año{" "}
          <Input
            type="text"
            value={year}
            onChange={(e) => onYearChange(e.target.value)}
            className="inline-block w-20 mx-1 text-center font-bold border-gray-300"
          />{" "}
          <span className="text-red-600">{organization}</span>
        </h1>
      </div>
      <div className="flex gap-2">
        <Button onClick={onExport} variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          EXCEL
        </Button>
        <Button
          onClick={onSave}
          className="bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-400 disabled:cursor-not-allowed"
          size="sm"
          disabled={!hasChanges}
        >
          <Save className="mr-2 h-4 w-4" />
          GUARDAR
        </Button>
      </div>
    </div>
  )
}