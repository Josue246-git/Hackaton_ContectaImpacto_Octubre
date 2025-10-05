import { useState, useCallback, useEffect, useRef } from 'react'
import { dataService } from '../services/data.service'
import { getMonthlyReports, getReporteItems, createOrUpdateReport, type ReporteData } from '../services/reportes.service'
import { transformTemplateToReport } from '../utils/transformTemplateToReport'
import { useMetricCalculations } from './useMetricCalculations'
import type { AxisGroup, MetricColumn } from '../types'

interface UseReportDataReturn {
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

export const useReportData = (foundationId: number = 1): UseReportDataReturn => {
  console.log('🎣 useReportData llamado/ejecutado')

  const [year, setYear] = useState("2024")
  const [organization, setOrganization] = useState("BAAC - BAA CUENCA")
  const [loading, setLoading] = useState(true)
  const [axisGroups, setAxisGroups] = useState<AxisGroup[]>([])
  const [changedRows, setChangedRows] = useState<Set<string>>(new Set())
  const [hasChanges, setHasChanges] = useState(false)
  const [inputValues, setInputValues] = useState<Record<string, string>>({})

  // Get calculation functions
  const { calculateCalculatedMetric } = useMetricCalculations()

  // Use ref to track changed rows without causing re-renders
  const changedRowsRef = useRef<Set<string>>(new Set())

  // Use ref to track axisGroups without causing re-renders in handleSave
  const axisGroupsRef = useRef<AxisGroup[]>(axisGroups)

  // Update axisGroups ref when axisGroups change
  useEffect(() => {
    axisGroupsRef.current = axisGroups
  }, [axisGroups])

  // Use ref to track inputValues without causing re-renders in syncInputValuesToAxisGroups
  const inputValuesRef = useRef<Record<string, string>>(inputValues)

  // Update inputValues ref when inputValues change
  useEffect(() => {
    inputValuesRef.current = inputValues
  }, [inputValues])

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)

        // Load foundation and template data in parallel
        const { foundation, template } = await dataService.getCompleteFoundationData(foundationId)

        if (foundation) {
          setOrganization(`${foundation.nombre_corto} - ${foundation.nombre}`)
        }

        if (template) {
          console.log('🔄 Processing template:', template)
          const transformedData = transformTemplateToReport(template)
          console.log('🔄 Transformed data:', transformedData)

          if (transformedData.length === 0) {
            console.log('⚠️ No axis groups generated from template - template may be empty')
            // Create a fallback empty state or show appropriate message
            setAxisGroups([])
          } else {
            // Load existing reports and populate values
            const reports = await getMonthlyReports(foundationId, parseInt(year))

            // Populate axis groups with existing data
            const populatedData = await populateWithExistingData(transformedData, reports)

            setAxisGroups(populatedData)
          }
        } else {
          console.log('❌ No template found for foundation')
          setAxisGroups([])
        }
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [foundationId, year])

  const populateWithExistingData = async (axisGroups: AxisGroup[], reports: ReporteData[]): Promise<AxisGroup[]> => {
    const populatedGroups = [...axisGroups]

    for (const report of reports) {
      const items = await getReporteItems(report.id)
      const monthKey = getMonthKey(report.mes_informe)

      items.forEach(item => {
        // Find the corresponding metric in axis groups
        populatedGroups.forEach(group => {
          const metric = group.metrics.find((m: MetricColumn) => m.metricName === item.indicador)
          if (metric) {
            metric.values[monthKey as keyof typeof metric.values] = item.valor
          }
        })
      })
    }

    return populatedGroups
  }

  const getMonthKey = (month: number): string => {
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
    return months[month - 1] || 'ene'
  }

  const handleInputChange = useCallback((metricId: string, month: string, newValue: string) => {
    console.log('🔧 handleInputChange llamado:', { metricId, month, newValue })

    // Update local input values without re-rendering the whole table
    const inputKey = `${metricId}-${month}`
    console.log('📊 Actualizando inputValues:', { inputKey, newValue })
    setInputValues(prev => {
      console.log('📈 setInputValues prev:', Object.keys(prev))
      const result = {
        ...prev,
        [inputKey]: newValue
      }
      console.log('📈 setInputValues new:', Object.keys(result))

      return result
    })
  }, [])

  // Check if there are real changes by comparing inputValues with original values
  useEffect(() => {
    const hasRealChanges = Object.entries(inputValues).some(([key, value]) => {
      // Extract metricId and month from key
      const lastDashIndex = key.lastIndexOf('-')
      const metricId = key.substring(0, lastDashIndex)
      const month = key.substring(lastDashIndex + 1)

      // Find original value in axisGroups
      let originalValue = ''
      for (const group of axisGroups) {
        const metric = group.metrics.find(m => m.id === metricId)
        if (metric) {
          originalValue = metric.values[month as keyof typeof metric.values] || ''
          break
        }
      }

      // Check if value is different from original
      return value !== originalValue
    })

    setHasChanges(hasRealChanges)
  }, [inputValues, axisGroups])

  const handleSave = useCallback(async () => {
    try {
      const yearInt = parseInt(year)

      // Sync input values to axis groups before saving
      setAxisGroups(prevGroups => {
        return prevGroups.map(group => ({
          ...group,
          metrics: group.metrics.map(metric => ({
            ...metric,
            values: {
              ...metric.values,
              ene: inputValuesRef.current[`${metric.id}-ene`] || metric.values.ene,
              feb: inputValuesRef.current[`${metric.id}-feb`] || metric.values.feb,
              mar: inputValuesRef.current[`${metric.id}-mar`] || metric.values.mar,
              abr: inputValuesRef.current[`${metric.id}-abr`] || metric.values.abr,
              may: inputValuesRef.current[`${metric.id}-may`] || metric.values.may,
              jun: inputValuesRef.current[`${metric.id}-jun`] || metric.values.jun,
              jul: inputValuesRef.current[`${metric.id}-jul`] || metric.values.jul,
              ago: inputValuesRef.current[`${metric.id}-ago`] || metric.values.ago,
              sep: inputValuesRef.current[`${metric.id}-sep`] || metric.values.sep,
              oct: inputValuesRef.current[`${metric.id}-oct`] || metric.values.oct,
              nov: inputValuesRef.current[`${metric.id}-nov`] || metric.values.nov,
              dic: inputValuesRef.current[`${metric.id}-dic`] || metric.values.dic
            }
          }))
        }))
      })

      // Save only changed months
      const months = [
        { key: 'ene', number: 1 },
        { key: 'feb', number: 2 },
        { key: 'mar', number: 3 },
        { key: 'abr', number: 4 },
        { key: 'may', number: 5 },
        { key: 'jun', number: 6 },
        { key: 'jul', number: 7 },
        { key: 'ago', number: 8 },
        { key: 'sep', number: 9 },
        { key: 'oct', number: 10 },
        { key: 'nov', number: 11 },
        { key: 'dic', number: 12 }
      ]

      let savedCount = 0

      for (const month of months) {
        // Check if this month has any changes
        const monthHasChanges = axisGroupsRef.current.some(group =>
          group.metrics.some(metric => {
            const inputKey = `${metric.id}-${month.key}`
            const inputValue = inputValues[inputKey]
            const originalValue = metric.values[month.key as keyof typeof metric.values] || ''
            return inputValue !== undefined && inputValue !== originalValue
          })
        )

        if (!monthHasChanges) continue

        // Collect all metric values for this month
        const monthData: Record<string, string> = {}

        axisGroupsRef.current.forEach(group => {
          group.metrics.forEach(metric => {
            let value: string

            if (metric.tipo === 'calculated' && metric.formula) {
              // Calculate the value for calculated metrics
              value = calculateCalculatedMetric(metric, month.key, inputValues, axisGroupsRef.current)
            } else {
              // For regular metrics, use input value or original value
              value = inputValues[`${metric.id}-${month.key}`] || metric.values[month.key as keyof typeof metric.values]
            }

            monthData[metric.metricName] = value
          })
        })

        // Create or update report for this month
        await createOrUpdateReport(foundationId, yearInt, month.number, monthData)
        savedCount++
      }

      // Clear changes after successful save
      changedRowsRef.current.clear()
      setChangedRows(new Set())
      setHasChanges(false)
      setInputValues({})

      alert(savedCount > 0
        ? `Se guardaron exitosamente ${savedCount} reporte(s)`
        : "No hay cambios para guardar")
    } catch (error) {
      console.error('Error saving reports:', error)
      alert("Error al guardar los reportes")
    }
  }, [year, inputValues, foundationId])

  const toggleAxis = useCallback((axisId: string) => {
    setAxisGroups(prevGroups => prevGroups.map((group) => (group.id === axisId ? { ...group, expanded: !group.expanded } : group)))
  }, [])

  return {
    axisGroups,
    inputValues,
    hasChanges,
    loading,
    year,
    organization,
    setYear,
    handleInputChange,
    handleSave,
    toggleAxis
  }
}

