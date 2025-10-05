import React from 'react'
import { Input } from '@/components/ui/input'
import type { MetricColumn } from '../services/fundacionReportes.service'

interface MetricInputProps {
  metric: MetricColumn
  month: string
  value: string
  onChange: (value: string) => void
  isTotal: boolean
}

export const MetricInput = React.memo<MetricInputProps>(({
  metric,
  month,
  value,
  onChange,
  isTotal
}) => {
  console.log('🎯 MetricInput renderizado:', { metric: metric.metricName, month, value, isTotal })

  return (
    <div className={`border border-gray-300 px-1 py-1 ${isTotal ? "bg-red-50" : ""}`}>
      <Input
        type="text"
        value={value || ""}
        onChange={(e) => {
          console.log('📝 MetricInput onChange:', { metric: metric.metricName, month, newValue: e.target.value })
          onChange(e.target.value)
        }}
        onFocus={() => console.log('🎯 MetricInput onFocus:', { metric: metric.metricName, month })}
        onBlur={() => console.log('🎯 MetricInput onBlur:', { metric: metric.metricName, month })}
        className={`w-full border-0 focus:ring-1 focus:ring-red-500 text-center bg-transparent px-1 py-0 h-7 text-sm ${isTotal ? "font-semibold" : ""}`}
      />
    </div>
  )
})