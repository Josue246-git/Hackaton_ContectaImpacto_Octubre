import { useCallback } from 'react'
import { evaluateFormula, extractReferencedMetrics } from '../utils/transformTemplateToReport'
import type { MetricColumn } from '../services/fundacionReportes.service'

interface UseMetricCalculationsReturn {
  calculateCalculatedMetric: (metric: MetricColumn, month: string, inputValues: Record<string, string>, axisGroups: any[]) => string
  calculateMetricValues: (metric: MetricColumn, allMetrics: MetricColumn[], inputValues: Record<string, string>) => string
}

export const useMetricCalculations = (): UseMetricCalculationsReturn => {
  const calculateCalculatedMetric = useCallback((
    metric: MetricColumn,
    month: string,
    inputValues: Record<string, string>,
    axisGroups: any[]
  ): string => {
    if (metric.tipo !== 'calculated' || !metric.formula) {
      // For regular metrics, return the input value for the specific month
      const inputKey = `${metric.id}-${month}`
      const inputValue = inputValues[inputKey]
      const originalValue = metric.values[month as keyof typeof metric.values]
      return inputValue !== undefined ? inputValue : originalValue
    }

    try {
      const values: Record<string, number> = {}

      // Extract referenced metrics from formula
      const referencedMetrics = extractReferencedMetrics(metric.formula)

      referencedMetrics.forEach(refMetricName => {
        // Find the referenced metric in all axis groups by name
        let refMetric: MetricColumn | undefined
        axisGroups.forEach(group => {
          const found = group.metrics.find(m => m.metricName === refMetricName)
          if (found) refMetric = found
        })

        if (refMetric) {
          // Get the value for the specific month - first check inputValues, then fallback to axisGroups
          const inputKey = `${refMetric.id}-${month}`
          const inputValue = inputValues[inputKey]
          const originalValue = refMetric.values[month as keyof typeof refMetric.values]
          const monthValue = inputValue !== undefined ? inputValue : originalValue

          // Better parsing: handle empty strings, null, undefined
          let numericValue = 0
          if (monthValue && monthValue.trim() !== '') {
            const parsed = parseFloat(monthValue.toString().replace(',', '.'))
            if (!isNaN(parsed)) {
              numericValue = parsed
            }
          }

          values[refMetricName] = numericValue
        }
      })

      const result = evaluateFormula(metric.formula, values)
      return isNaN(result) || !isFinite(result) ? '0.00' : result.toFixed(2)
    } catch (error) {
      console.error('Error calculating metric:', error)
      return '0'
    }
  }, [])

  const calculateMetricValues = useCallback((
    metric: MetricColumn,
    allMetrics: MetricColumn[],
    inputValues: Record<string, string>
  ): string => {
    if (metric.tipo === 'calculated' && metric.formula) {
      try {
        const values: Record<string, number> = {}

        // Extract referenced metrics from formula
        const referencedMetrics = extractReferencedMetrics(metric.formula)

        referencedMetrics.forEach(refMetricName => {
          const refMetric = allMetrics.find(m => m.metricName === refMetricName)
          if (refMetric) {
            // Calculate total for referenced metric using inputValues first
            const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
            const monthValues = months.map(monthKey => {
              const inputKey = `${refMetric.id}-${monthKey}`
              const inputValue = inputValues[inputKey]
              return inputValue || refMetric.values[monthKey as keyof typeof refMetric.values]
            }).filter(val => val !== '' && !isNaN(parseFloat(val)))
            .map(val => parseFloat(val))
            values[refMetricName] = monthValues.reduce((sum, val) => sum + val, 0)
          }
        })

        const result = evaluateFormula(metric.formula, values)
        return result.toFixed(2)
      } catch (error) {
        console.error('Error calculating metric:', error)
        return '0'
      }
    } else {
      // For regular metrics, calculate total using inputValues first
      const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
      const monthValues = months.map(monthKey => {
        const inputKey = `${metric.id}-${monthKey}`
        const inputValue = inputValues[inputKey]
        return inputValue || metric.values[monthKey as keyof typeof metric.values]
      }).filter(val => val !== '' && !isNaN(parseFloat(val)))
      .map(val => parseFloat(val))
      return monthValues.reduce((sum, val) => sum + val, 0).toString()
    }
  }, [])

  return {
    calculateCalculatedMetric,
    calculateMetricValues
  }
}