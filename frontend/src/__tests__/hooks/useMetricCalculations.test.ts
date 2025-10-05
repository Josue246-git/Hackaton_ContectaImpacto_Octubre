import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useMetricCalculations } from '../../FundacionReportes/hooks/useMetricCalculations'
import type { AxisGroup, MetricColumn } from '../../FundacionReportes/services/fundacionReportes.service'

describe('useMetricCalculations', () => {
  const mockAxisGroups: AxisGroup[] = [
    {
      id: 'axis-1',
      name: 'Eje 1',
      expanded: true,
      color: '#ff0000',
      metrics: [
        {
          id: 'metric-1',
          metricName: 'Métrica 1',
          tipo: 'regular',
          values: {
            ene: '10',
            feb: '20',
            mar: '30',
            abr: '40',
            may: '50',
            jun: '60',
            jul: '70',
            ago: '80',
            sep: '90',
            oct: '100',
            nov: '110',
            dic: '120'
          }
        },
        {
          id: 'metric-2',
          metricName: 'Métrica 2',
          tipo: 'calculated',
          values: {
            ene: '0',
            feb: '0',
            mar: '0',
            abr: '0',
            may: '0',
            jun: '0',
            jul: '0',
            ago: '0',
            sep: '0',
            oct: '0',
            nov: '0',
            dic: '0'
          },
          formula: '$$("metric-1" * 2)$$'
        },
        {
          id: 'metric-3',
          metricName: 'Métrica 3',
          tipo: 'calculated',
          values: {
            ene: '0',
            feb: '0',
            mar: '0',
            abr: '0',
            may: '0',
            jun: '0',
            jul: '0',
            ago: '0',
            sep: '0',
            oct: '0',
            nov: '0',
            dic: '0'
          },
          formula: '$$("metric-1" + "metric-2")$$'
        }
      ]
    }
  ]

  const mockInputValues: Record<string, string> = {
    'metric-1-ene': '15',
    'metric-1-feb': '25'
  }

  describe('calculateCalculatedMetric', () => {
    it('should calculate simple formula', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric = mockAxisGroups[0].metrics[1] // metric-2 with formula 'metric-1 * 2'
      const calculatedValue = calculateCalculatedMetric(metric, 'ene', mockInputValues, mockAxisGroups)

      expect(calculatedValue).toBe('30.00') // 15 * 2
    })

    it('should calculate complex formula', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric = mockAxisGroups[0].metrics[2] // metric-3 with formula 'metric-1 + metric-2'
      const calculatedValue = calculateCalculatedMetric(metric, 'ene', mockInputValues, mockAxisGroups)

      expect(calculatedValue).toBe('45.00') // 15 + (15 * 2) = 45
    })

    it('should use metric values when input values are not available', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric = mockAxisGroups[0].metrics[1] // metric-2 with formula 'metric-1 * 2'
      const calculatedValue = calculateCalculatedMetric(metric, 'mar', {}, mockAxisGroups)

      expect(calculatedValue).toBe('60.00') // 30 * 2 (using metric.values)
    })

    it('should handle division by zero', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric: MetricColumn = {
        id: 'metric-4',
        metricName: 'Métrica 4',
        tipo: 'calculated',
        values: {
          ene: '0',
          feb: '0',
          mar: '0',
          abr: '0',
          may: '0',
          jun: '0',
          jul: '0',
          ago: '0',
          sep: '0',
          oct: '0',
          nov: '0',
          dic: '0'
        },
        formula: '$$("metric-1" / 0)$$'
      }

      const calculatedValue = calculateCalculatedMetric(metric, 'ene', mockInputValues, mockAxisGroups)

      expect(calculatedValue).toBe('0.00')
    })

    it('should handle invalid formula', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric: MetricColumn = {
        id: 'metric-5',
        metricName: 'Métrica 5',
        tipo: 'calculated',
        values: {
          ene: '0',
          feb: '0',
          mar: '0',
          abr: '0',
          may: '0',
          jun: '0',
          jul: '0',
          ago: '0',
          sep: '0',
          oct: '0',
          nov: '0',
          dic: '0'
        },
        formula: '$$(invalid formula)$$'
      }

      const calculatedValue = calculateCalculatedMetric(metric, 'ene', mockInputValues, mockAxisGroups)

      expect(calculatedValue).toBe('0.00')
    })

    it('should handle missing referenced metric', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric: MetricColumn = {
        id: 'metric-6',
        metricName: 'Métrica 6',
        tipo: 'calculated',
        values: {
          ene: '0',
          feb: '0',
          mar: '0',
          abr: '0',
          may: '0',
          jun: '0',
          jul: '0',
          ago: '0',
          sep: '0',
          oct: '0',
          nov: '0',
          dic: '0'
        },
        formula: '$$("non-existent-metric" * 2)$$'
      }

      const calculatedValue = calculateCalculatedMetric(metric, 'ene', mockInputValues, mockAxisGroups)

      expect(calculatedValue).toBe('0.00')
    })

    it('should handle regular metrics', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateCalculatedMetric } = result.current

      const metric = mockAxisGroups[0].metrics[0] // metric-1 (regular)
      const calculatedValue = calculateCalculatedMetric(metric, 'ene', mockInputValues, mockAxisGroups)

      expect(calculatedValue).toBe('15') // Should return the input value
    })
  })

  describe('calculateMetricValues', () => {
    it('should sum all values for a regular metric', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateMetricValues } = result.current

      const metric = mockAxisGroups[0].metrics[0] // metric-1
      const allMetrics = mockAxisGroups.flatMap(group => group.metrics)
      const total = calculateMetricValues(metric, allMetrics, mockInputValues)

      // Expected: 15 (ene input) + 25 (feb input) + 30 (mar) + 40 (abr) + ... + 120 (dic)
      const expected = 15 + 25 + 30 + 40 + 50 + 60 + 70 + 80 + 90 + 100 + 110 + 120
      expect(total).toBe(expected.toString())
    })

    it('should use metric values when input values are not available', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateMetricValues } = result.current

      const metric = mockAxisGroups[0].metrics[0] // metric-1
      const allMetrics = mockAxisGroups.flatMap(group => group.metrics)
      const total = calculateMetricValues(metric, allMetrics, {})

      // Expected: 10 + 20 + 30 + ... + 120 (using metric.values)
      const expected = 10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90 + 100 + 110 + 120
      expect(total).toBe(expected.toString())
    })

    it('should handle empty values', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateMetricValues } = result.current

      const metric: MetricColumn = {
        id: 'metric-7',
        metricName: 'Métrica 7',
        tipo: 'regular',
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
          dic: ''
        }
      }

      const allMetrics = [metric]
      const total = calculateMetricValues(metric, allMetrics, {})

      expect(total).toBe('0')
    })

    it('should handle non-numeric values', () => {
      const { result } = renderHook(() => useMetricCalculations())
      const { calculateMetricValues } = result.current

      const metric: MetricColumn = {
        id: 'metric-8',
        metricName: 'Métrica 8',
        tipo: 'regular',
        values: {
          ene: 'abc',
          feb: 'def',
          mar: '10',
          abr: '20',
          may: '30',
          jun: '40',
          jul: '50',
          ago: '60',
          sep: '70',
          oct: '80',
          nov: '90',
          dic: '100'
        }
      }

      const allMetrics = [metric]
      const total = calculateMetricValues(metric, allMetrics, {})

      // Should only sum numeric values
      const expected = 10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90 + 100
      expect(total).toBe(expected.toString())
    })
  })

  describe('hook consistency', () => {
    it('should return stable functions', () => {
      const { result, rerender } = renderHook(() => useMetricCalculations())

      const initialFunctions = result.current
      rerender()
      const updatedFunctions = result.current

      expect(initialFunctions.calculateCalculatedMetric).toBe(updatedFunctions.calculateCalculatedMetric)
      expect(initialFunctions.calculateMetricValues).toBe(updatedFunctions.calculateMetricValues)
    })
  })
})