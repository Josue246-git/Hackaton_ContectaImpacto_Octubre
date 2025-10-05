import { describe, it, expect } from 'vitest'
import { createTableData, duplicateMetricInGroup, deleteMetricFromGroup } from '../../FundacionReportes/utils/reportUtils'
import type { AxisGroup, MetricColumn } from '../../FundacionReportes/services/fundacionReportes.service'

describe('reportUtils', () => {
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
          formula: 'metric-1 * 2'
        }
      ]
    },
    {
      id: 'axis-2',
      name: 'Eje 2',
      expanded: false,
      color: '#00ff00',
      metrics: [
        {
          id: 'metric-3',
          metricName: 'Métrica 3',
          tipo: 'regular',
          values: {
            ene: '5',
            feb: '10',
            mar: '15',
            abr: '20',
            may: '25',
            jun: '30',
            jul: '35',
            ago: '40',
            sep: '45',
            oct: '50',
            nov: '55',
            dic: '60'
          }
        }
      ]
    }
  ]

  const mockInputValues: Record<string, string> = {
    'metric-1-ene': '15',
    'metric-1-feb': '25'
  }

  const mockCalculateMetricValues = vi.fn((metric: MetricColumn, allMetrics: MetricColumn[]) => {
    if (metric.tipo === 'calculated') {
      return '240'
    }
    return '720'
  })

  describe('createTableData', () => {
    it('should create table data with 12 months and total row', () => {
      const config = {
        axisGroups: mockAxisGroups,
        inputValues: mockInputValues,
        calculateMetricValues: mockCalculateMetricValues
      }

      const result = createTableData(config)

      expect(result).toHaveLength(13) // 12 months + total row
      expect(result[0]).toEqual({
        month: 'ene',
        label: 'ENE',
        'metric-1': '15', // From inputValues
        'metric-2': '0'  // From metric.values
      })
      expect(result[1]).toEqual({
        month: 'feb',
        label: 'FEB',
        'metric-1': '25', // From inputValues
        'metric-2': '0'  // From metric.values
      })
      expect(result[12]).toEqual({
        month: 'total',
        label: 'TOTAL',
        'metric-1': '720',
        'metric-2': '240'
      })
    })

    it('should only include metrics from expanded axis groups', () => {
      const config = {
        axisGroups: mockAxisGroups,
        inputValues: mockInputValues,
        calculateMetricValues: mockCalculateMetricValues
      }

      const result = createTableData(config)

      // All months should only have metrics from axis-1 (expanded)
      result.forEach(row => {
        expect(row).toHaveProperty('metric-1')
        expect(row).toHaveProperty('metric-2')
        expect(row).not.toHaveProperty('metric-3') // From axis-2 (not expanded)
      })
    })

    it('should use input values when available, otherwise use metric values', () => {
      const config = {
        axisGroups: mockAxisGroups,
        inputValues: mockInputValues,
        calculateMetricValues: mockCalculateMetricValues
      }

      const result = createTableData(config)

      // January uses input value
      expect(result[0]['metric-1']).toBe('15')
      // March uses metric value (no input value)
      expect(result[2]['metric-1']).toBe('30')
    })

    it('should call calculateMetricValues for total row', () => {
      const config = {
        axisGroups: mockAxisGroups,
        inputValues: mockInputValues,
        calculateMetricValues: mockCalculateMetricValues
      }

      createTableData(config)

      expect(mockCalculateMetricValues).toHaveBeenCalledTimes(2) // 2 metrics in expanded axis
    })

    it('should handle empty axis groups', () => {
      const config = {
        axisGroups: [],
        inputValues: {},
        calculateMetricValues: mockCalculateMetricValues
      }

      const result = createTableData(config)

      expect(result).toHaveLength(13)
      expect(result[0]).toEqual({
        month: 'ene',
        label: 'ENE'
      })
      expect(result[12]).toEqual({
        month: 'total',
        label: 'TOTAL'
      })
    })

    it('should handle axis groups with no metrics', () => {
      const axisGroupsWithNoMetrics = [
        {
          id: 'axis-empty',
          name: 'Empty Axis',
          expanded: true,
          color: '#0000ff',
          metrics: []
        }
      ]

      const config = {
        axisGroups: axisGroupsWithNoMetrics,
        inputValues: {},
        calculateMetricValues: mockCalculateMetricValues
      }

      const result = createTableData(config)

      expect(result).toHaveLength(13)
      expect(result[0]).toEqual({
        month: 'ene',
        label: 'ENE'
      })
    })
  })

  describe('duplicateMetricInGroup', () => {
    it('should duplicate metric in the specified axis group', () => {
      const result = duplicateMetricInGroup(mockAxisGroups, 'axis-1', 'metric-1')

      const targetGroup = result.find(group => group.id === 'axis-1')
      expect(targetGroup).toBeDefined()
      expect(targetGroup!.metrics).toHaveLength(3)

      const duplicatedMetric = targetGroup!.metrics.find(m => m.id.includes('copy'))
      expect(duplicatedMetric).toBeDefined()
      expect(duplicatedMetric!.metricName).toBe('Métrica 1 (Copia)')
      expect(duplicatedMetric!.values).toEqual(mockAxisGroups[0].metrics[0].values)
    })

    it('should not modify other axis groups', () => {
      const result = duplicateMetricInGroup(mockAxisGroups, 'axis-1', 'metric-1')

      const otherGroup = result.find(group => group.id === 'axis-2')
      expect(otherGroup).toEqual(mockAxisGroups[1])
    })

    it('should return original array when axis not found', () => {
      const result = duplicateMetricInGroup(mockAxisGroups, 'axis-nonexistent', 'metric-1')

      expect(result).toEqual(mockAxisGroups)
    })

    it('should return original array when metric not found', () => {
      const result = duplicateMetricInGroup(mockAxisGroups, 'axis-1', 'metric-nonexistent')

      expect(result).toEqual(mockAxisGroups)
    })

    it('should generate unique ID for duplicated metric', () => {
      const result1 = duplicateMetricInGroup(mockAxisGroups, 'axis-1', 'metric-1')
      const result2 = duplicateMetricInGroup(mockAxisGroups, 'axis-1', 'metric-1')

      const duplicatedMetric1 = result1.find(group => group.id === 'axis-1')!.metrics.find(m => m.id.includes('copy'))
      const duplicatedMetric2 = result2.find(group => group.id === 'axis-1')!.metrics.find(m => m.id.includes('copy'))

      expect(duplicatedMetric1!.id).not.toBe(duplicatedMetric2!.id)
    })
  })

  describe('deleteMetricFromGroup', () => {
    it('should delete metric from the specified axis group', () => {
      const result = deleteMetricFromGroup(mockAxisGroups, 'axis-1', 'metric-1')

      const targetGroup = result.find(group => group.id === 'axis-1')
      expect(targetGroup).toBeDefined()
      expect(targetGroup!.metrics).toHaveLength(1)
      expect(targetGroup!.metrics.find(m => m.id === 'metric-1')).toBeUndefined()
    })

    it('should not modify other axis groups', () => {
      const result = deleteMetricFromGroup(mockAxisGroups, 'axis-1', 'metric-1')

      const otherGroup = result.find(group => group.id === 'axis-2')
      expect(otherGroup).toEqual(mockAxisGroups[1])
    })

    it('should return original array when axis not found', () => {
      const result = deleteMetricFromGroup(mockAxisGroups, 'axis-nonexistent', 'metric-1')

      expect(result).toEqual(mockAxisGroups)
    })

    it('should return original array when metric not found', () => {
      const result = deleteMetricFromGroup(mockAxisGroups, 'axis-1', 'metric-nonexistent')

      expect(result).toEqual(mockAxisGroups)
    })

    it('should handle deleting last metric in group', () => {
      const result = deleteMetricFromGroup(mockAxisGroups, 'axis-2', 'metric-3')

      const targetGroup = result.find(group => group.id === 'axis-2')
      expect(targetGroup).toBeDefined()
      expect(targetGroup!.metrics).toHaveLength(0)
    })
  })
})