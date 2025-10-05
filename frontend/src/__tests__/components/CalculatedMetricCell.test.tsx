import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CalculatedMetricCell } from '../../FundacionReportes/components/CalculatedMetricCell'
import type { MetricColumn } from '../../FundacionReportes/services/fundacionReportes.service'

describe('CalculatedMetricCell', () => {
  const mockMetric: MetricColumn = {
    id: 'metric-1',
    metricName: 'Métrica Calculada',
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

  it('renders with correct value', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="45"
        isTotal={false}
      />
    )

    const cell = screen.getByText('45')
    expect(cell).toBeInTheDocument()
  })

  it('renders empty string when value is empty', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value=""
        isTotal={false}
      />
    )

    const cell = screen.getByText('', { selector: '.flex.items-center.justify-center' })
    expect(cell).toBeInTheDocument()
  })

  it('applies correct base styling', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="45"
        isTotal={false}
      />
    )

    const container = screen.getByText('45').closest('div.border')
    expect(container).toHaveClass('border', 'border-gray-300', 'px-1', 'py-1', 'bg-gray-50')
  })

  it('applies correct styling for total cells', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="total"
        value="720"
        isTotal={true}
      />
    )

    const container = screen.getByText('720').closest('div.border')
    expect(container).toHaveClass('bg-red-50')
  })

  it('does not apply total styling for regular cells', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="45"
        isTotal={false}
      />
    )

    const container = screen.getByText('45').closest('div.border')
    expect(container).not.toHaveClass('bg-red-50')
  })

  it('applies correct text styling for regular cells', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="45"
        isTotal={false}
      />
    )

    const textElement = screen.getByText('45')
    expect(textElement).toHaveClass('text-center', 'px-1', 'py-0', 'h-7', 'text-sm', 'flex', 'items-center', 'justify-center', 'text-gray-600')
    expect(textElement).not.toHaveClass('font-semibold')
  })

  it('applies correct text styling for total cells', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="total"
        value="720"
        isTotal={true}
      />
    )

    const textElement = screen.getByText('720')
    expect(textElement).toHaveClass('font-semibold')
  })

  it('handles numeric values correctly', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="123.45"
        isTotal={false}
      />
    )

    const cell = screen.getByText('123.45')
    expect(cell).toBeInTheDocument()
  })

  it('handles zero values correctly', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="0"
        isTotal={false}
      />
    )

    const cell = screen.getByText('0')
    expect(cell).toBeInTheDocument()
  })

  it('has correct flex container styling', () => {
    render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="45"
        isTotal={false}
      />
    )

    const textElement = screen.getByText('45')
    expect(textElement).toHaveClass('flex', 'items-center', 'justify-center')
  })

  it('maintains consistent structure regardless of value', () => {
    const { rerender } = render(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value="45"
        isTotal={false}
      />
    )

    const initialContainer = screen.getByText('45').closest('div.border')

    rerender(
      <CalculatedMetricCell
        metric={mockMetric}
        month="ene"
        value=""
        isTotal={false}
      />
    )

    const updatedContainer = screen.getByText('', { selector: '.flex.items-center.justify-center' }).closest('div.border')
    expect(updatedContainer).toHaveClass(...initialContainer!.classList)
  })
})