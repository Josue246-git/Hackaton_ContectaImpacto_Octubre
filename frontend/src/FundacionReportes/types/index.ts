import { PlantillaItemData, EjeData, PlantillaData, FundacionData } from './fundacionReportes.service'

export interface AxisGroup {
  id: string
  name: string
  expanded: boolean
  color: string | null
  metrics: MetricColumn[]
}

export interface MetricColumn {
  id: string
  metricName: string
  tipo: 'regular' | 'calculated'
  values: Record<string, string>
  formula?: string
  unidad?: string
}

export interface MonthData {
  month: string
  label: string
  [key: string]: string | undefined
}

export interface TableDataConfig {
  axisGroups: AxisGroup[]
  inputValues: Record<string, string>
  calculateMetricValues: (metric: MetricColumn, allMetrics: MetricColumn[]) => string
}

export interface UseReportDataReturn {
  axisGroups: AxisGroup[]
  inputValues: Record<string, string>
  hasChanges: boolean
  loading: boolean
  year: string
  organization: string
  setYear: (year: string) => void
  handleInputChange: (metricId: string, month: string, value: string) => void
  handleSave: () => Promise<void>
  toggleAxis: (axisId: string) => void
}

export interface UseMetricCalculationsReturn {
  calculateCalculatedMetric: (metric: MetricColumn, month: string, inputValues: Record<string, string>, axisGroups: AxisGroup[]) => string
  calculateMetricValues: (metric: MetricColumn, allMetrics: MetricColumn[], inputValues: Record<string, string>) => string
}

export interface ReportHeaderProps {
  year: string
  organization: string
  hasChanges: boolean
  onYearChange: (year: string) => void
  onSave: () => void
  onExport: () => void
}

export interface ReportTableProps {
  axisGroups: AxisGroup[]
  inputValues: Record<string, string>
  calculateCalculatedMetric: (metric: MetricColumn, month: string) => string
  calculateMetricValues: (metric: MetricColumn, allMetrics: MetricColumn[]) => string
  onInputChange: (metricId: string, month: string, value: string) => void
  onToggleAxis: (axisId: string) => void
  onDuplicateMetric: (axisId: string, metricId: string) => void
  onDeleteMetric: (axisId: string, metricId: string) => void
}

export interface MetricInputProps {
  metric: MetricColumn
  month: string
  value: string
  onChange: (value: string) => void
  isTotal: boolean
}

export interface CalculatedMetricCellProps {
  metric: MetricColumn
  month: string
  value: string
  isTotal: boolean
}

export interface MetricActionsProps {
  onDuplicate: () => void
  onDelete: () => void
  metricName: string
}