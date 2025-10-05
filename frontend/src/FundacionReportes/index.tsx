'use client'
import { useCallback, useRef, useMemo } from 'react'
import TitleFundacionReportes from './components/TitleFundacionReportes'
import { useReportData } from './hooks/useReportData'
import { useMetricCalculations } from './hooks/useMetricCalculations'
import { ReportHeader } from './components/ReportHeader'
import { ReportTable } from './components/ReportTable'
import type { MetricColumn } from './services/fundacionReportes.service'

const FundacionReportes = () => {
  console.log('🔄 FundacionReportes renderizado')

  // Custom hooks
  const {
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
  } = useReportData(1)

  const { calculateCalculatedMetric, calculateMetricValues } = useMetricCalculations()

  // Handler functions
  const handleExport = useCallback(() => {
    console.log("Exportando a Excel...")
    alert("Exportando reporte a Excel...")
  }, [])

  
  // Use refs to maintain stable function references
  const inputValuesRef = useRef(inputValues)
  const axisGroupsRef = useRef(axisGroups)
  const calculateCalculatedMetricRef = useRef(calculateCalculatedMetric)
  const calculateMetricValuesRef = useRef(calculateMetricValues)

  // Update refs when values change
  useMemo(() => {
    console.log('📝 Actualizando refs:', {
      inputValuesKeys: Object.keys(inputValues),
      axisGroupsLength: axisGroups.length
    })
    inputValuesRef.current = inputValues
    axisGroupsRef.current = axisGroups
    calculateCalculatedMetricRef.current = calculateCalculatedMetric
    calculateMetricValuesRef.current = calculateMetricValues
  }, [inputValues, axisGroups, calculateCalculatedMetric, calculateMetricValues])

  // Stable wrapper functions that use refs
  const wrappedCalculateCalculatedMetric = useCallback((metric: MetricColumn, month: string) => {
    console.log('🔢 wrappedCalculateCalculatedMetric llamado', { metric: metric.metricName, month })
    return calculateCalculatedMetricRef.current(metric, month, inputValuesRef.current, axisGroupsRef.current)
  }, [])

  const wrappedCalculateMetricValues = useCallback((metric: MetricColumn, allMetrics: MetricColumn[]) => {
    console.log('🔢 wrappedCalculateMetricValues llamado', { metric: metric.metricName })
    return calculateMetricValuesRef.current(metric, allMetrics, inputValuesRef.current)
  }, [])

  if (loading) {
    return (
      <section>
        <TitleFundacionReportes />
        <article>
          <div className="min-h-screen bg-gray-100">
            <div className="max-w-[1800px] mx-auto p-4 space-y-4">
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Cargando datos de la plantilla...</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    )
  }

  return (
    <section>
      <TitleFundacionReportes />
      <article>
        <div className="min-h-screen bg-gray-100">
          <div className="max-w-[1800px] mx-auto p-4 space-y-4">
            {/* Header */}
            <ReportHeader
              year={year}
              organization={organization}
              hasChanges={hasChanges}
              onYearChange={setYear}
              onSave={handleSave}
              onExport={handleExport}
            />

            {/* Table */}
            <ReportTable
              axisGroups={axisGroups}
              inputValues={inputValues}
              calculateCalculatedMetric={wrappedCalculateCalculatedMetric}
              calculateMetricValues={wrappedCalculateMetricValues}
              onInputChange={handleInputChange}
              onToggleAxis={toggleAxis}
            />
          </div>
        </div>
      </article>
    </section>
  )
}

export default FundacionReportes;