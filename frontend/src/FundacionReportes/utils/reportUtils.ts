import type { AxisGroup, MonthData, MetricColumn } from '../services/fundacionReportes.service'

export interface TableDataConfig {
  axisGroups: AxisGroup[]
  inputValues: Record<string, string>
  calculateMetricValues: (metric: MetricColumn, allMetrics: MetricColumn[]) => string
}

export const createTableData = (config: TableDataConfig): MonthData[] => {
  const { axisGroups, inputValues, calculateMetricValues } = config

  const months = [
    { key: "ene", label: "ENE" },
    { key: "feb", label: "FEB" },
    { key: "mar", label: "MAR" },
    { key: "abr", label: "ABR" },
    { key: "may", label: "MAY" },
    { key: "jun", label: "JUN" },
    { key: "jul", label: "JUL" },
    { key: "ago", label: "AGO" },
    { key: "sep", label: "SEP" },
    { key: "oct", label: "OCT" },
    { key: "nov", label: "NOV" },
    { key: "dic", label: "DIC" },
  ]

  const data: MonthData[] = months.map((month) => {
    const row: MonthData = {
      month: month.key,
      label: month.label,
    }

    axisGroups.forEach((group) => {
      if (group.expanded) {
        group.metrics.forEach((metric) => {
          const inputKey = `${metric.id}-${month.key}`
          const inputValue = inputValues[inputKey]
          row[metric.id] = inputValue || metric.values[month.key as keyof typeof metric.values]
        })
      }
    })

    return row
  })

  // Add total row
  const totalRow: MonthData = {
    month: "total",
    label: "TOTAL",
  }

  axisGroups.forEach((group) => {
    if (group.expanded) {
      group.metrics.forEach((metric) => {
        const allMetrics = axisGroups.flatMap(g => g.metrics)
        totalRow[metric.id] = calculateMetricValues(metric, allMetrics)
      })
    }
  })

  data.push(totalRow)

  return data
}

export const duplicateMetricInGroup = (
  axisGroups: AxisGroup[],
  axisId: string,
  metricId: string
): AxisGroup[] => {
  return axisGroups.map((group) => {
    if (group.id === axisId) {
      const metricToDuplicate = group.metrics.find((m) => m.id === metricId)
      if (metricToDuplicate) {
        const newMetric = {
          ...metricToDuplicate,
          id: `${metricId}-copy-${Date.now()}`,
          metricName: `${metricToDuplicate.metricName} (Copia)`,
        }
        return {
          ...group,
          metrics: [...group.metrics, newMetric],
        }
      }
    }
    return group
  })
}

export const deleteMetricFromGroup = (
  axisGroups: AxisGroup[],
  axisId: string,
  metricId: string
): AxisGroup[] => {
  return axisGroups.map((group) =>
    group.id === axisId
      ? {
          ...group,
          metrics: group.metrics.filter((m) => m.id !== metricId),
        }
      : group,
  )
}