import { PlantillaData, PlantillaItemData } from '../services/fundacionReportes.service'

interface MetricColumn {
  id: string
  axisName: string
  metricName: string
  values: {
    ene: string
    feb: string
    mar: string
    abr: string
    may: string
    jun: string
    jul: string
    ago: string
    sep: string
    oct: string
    nov: string
    dic: string
    total: string
  }
  tipo: string
  formula: string | null
  unidad: string | null
  objetivo: number | null
}

interface AxisGroup {
  id: string
  name: string
  metrics: MetricColumn[]
  expanded: boolean
}

export const transformTemplateToReport = (template: PlantillaData): AxisGroup[] => {
  console.log('Input template to transform:', template)

  // Group items by eje (only items with eje_id)
  const ejeGroups = new Map<number, PlantillaItemData[]>()

  template.items.forEach(item => {
    if (item.eje_id) {
      if (!ejeGroups.has(item.eje_id)) {
        ejeGroups.set(item.eje_id, [])
      }
      ejeGroups.get(item.eje_id)!.push(item)
    } else {
      console.log('Item without eje_id:', item)
    }
  })

  console.log('Items grouped by eje:', Array.from(ejeGroups.entries()))

  // Transform to AxisGroup structure
  const axisGroups: AxisGroup[] = []

  ejeGroups.forEach((items, ejeId) => {
    const eje = template.ejes.find(e => e.id === ejeId)
    console.log(`Looking for eje with id ${ejeId}:`, eje)

    if (!eje) {
      console.log(`Eje with id ${ejeId} not found in template.ejes`)
      return
    }

    const metrics: MetricColumn[] = items.map((item) => ({
      id: `${ejeId}-${item.id}`,
      axisName: eje.name || eje.descripcion, // Usar name si existe, si no descripcion
      metricName: item.nombre,
      values: {
        ene: '',
        feb: '',
        mar: '',
        abr: '',
        may: '',
        jun: '',
        jul: '',
        ago: '',
        sep: '',
        oct: '',
        nov: '',
        dic: '',
        total: ''
      },
      tipo: item.tipo,
      formula: item.formula,
      unidad: item.unidad,
      objetivo: item.objetivo
    }))

    const axisGroup = {
      id: ejeId.toString(),
      name: eje.name || eje.descripcion, // Usar name si existe, si no descripcion
      metrics,
      expanded: true
    }

    console.log('Created axis group:', axisGroup)
    axisGroups.push(axisGroup)
  })

  console.log('Final axis groups:', axisGroups)
  return axisGroups
}

export const evaluateFormula = (formula: string, values: Record<string, number>): number => {
  if (!formula) return 0

  try {
    let formulaExpression: string

    // Check if formula has $$ format or plain format
    if (formula.includes('$$')) {
      // Extract formula content between $$
      const formulaMatch = formula.match(/\$\$(.*?)\$\$/)
      if (!formulaMatch) return 0
      formulaExpression = formulaMatch[1]
    } else {
      // Use formula as is (plain format)
      formulaExpression = formula
    }

    // Replace indicator names with their values
    Object.entries(values).forEach(([key, value]) => {
      const regex = new RegExp(`\\"${key}\\"`, 'g')
      formulaExpression = formulaExpression.replace(regex, value.toString())
    })

    // Basic safety check - only allow numbers, operators, and parentheses
    if (!/^[0-9+\-*/().\s]+$/.test(formulaExpression)) {
      console.error('Invalid formula expression:', formulaExpression)
      return 0
    }

    // Evaluate the expression
    return Function('"use strict"; return (' + formulaExpression + ')')()
  } catch (error) {
    console.error('Error evaluating formula:', error)
    return 0
  }
}

export const calculateMetricTotals = (metrics: MetricColumn[]): Record<string, number> => {
  const totals: Record<string, number> = {}

  metrics.forEach(metric => {
    if (metric.tipo === 'calculated' && metric.formula) {
      const values: Record<string, number> = {}

      // Extract values from referenced metrics
      const referencedMetrics = extractReferencedMetrics(metric.formula)
      referencedMetrics.forEach(refMetricName => {
        const refMetric = metrics.find(m => m.metricName === refMetricName)
        if (refMetric) {
          // Sum all month values for the referenced metric
          const monthValues = Object.values(refMetric.values)
            .filter(val => val !== '' && !isNaN(parseFloat(val)))
            .map(val => parseFloat(val))
          values[refMetricName] = monthValues.reduce((sum, val) => sum + val, 0)
        }
      })

      totals[metric.metricName] = evaluateFormula(metric.formula, values)
    } else {
      // For regular metrics, sum all month values
      const monthValues = Object.values(metric.values)
        .filter(val => val !== '' && !isNaN(parseFloat(val)))
        .map(val => parseFloat(val))
      totals[metric.metricName] = monthValues.reduce((sum, val) => sum + val, 0)
    }
  })

  return totals
}

export const extractReferencedMetrics = (formula: string): string[] => {
  const matches = formula.match(/"([^"]+)"/g)
  return matches ? matches.map(match => match.replace(/"/g, '')) : []
}