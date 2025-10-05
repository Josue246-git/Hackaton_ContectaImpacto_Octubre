import React from 'react'
import type { MetricColumn } from '../services/fundacionReportes.service'

interface CalculatedMetricCellProps {
  metric: MetricColumn
  month: string
  value: string
  isTotal: boolean
}

export const CalculatedMetricCell: React.FC<CalculatedMetricCellProps> = ({
  metric,
  month,
  value,
  isTotal
}) => {
  return (
    <div className={`border border-gray-300 px-1 py-1 ${isTotal ? "bg-red-50" : ""} bg-gray-50`}>
      <div className={`w-full text-center px-1 py-0 h-7 text-sm flex items-center justify-center ${isTotal ? "font-semibold" : ""} text-gray-600`}>
        {value}
      </div>
    </div>
  )
}