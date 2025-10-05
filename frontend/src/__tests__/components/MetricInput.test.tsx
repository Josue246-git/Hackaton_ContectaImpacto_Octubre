import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MetricInput } from '../../FundacionReportes/components/MetricInput'
import type { MetricColumn } from '../../FundacionReportes/services/fundacionReportes.service'

describe('MetricInput', () => {
  const mockMetric: MetricColumn = {
    id: 'metric-1',
    metricName: 'Métrica de Prueba',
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
  }

  const mockOnChange = vi.fn()

  beforeEach(() => {
    mockOnChange.mockClear()
  })

  it('renders input with correct initial value', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="15"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('15')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('type', 'text')
  })

  it('renders empty string when value is undefined', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value=""
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('')
    expect(input).toBeInTheDocument()
  })

  it('calls onChange when input value changes', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="15"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('15')
    fireEvent.change(input, { target: { value: '25' } })

    expect(mockOnChange).toHaveBeenCalledWith('25')
  })

  it('applies correct styling for regular cells', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="15"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('15')
    const container = input.closest('div')

    expect(container).toHaveClass('border', 'border-gray-300', 'px-1', 'py-1')
    expect(input).toHaveClass('text-center', 'bg-transparent', 'px-1', 'py-0', 'h-7', 'text-sm')
    expect(input).not.toHaveClass('font-semibold')
  })

  it('applies correct styling for total cells', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="total"
        value="720"
        onChange={mockOnChange}
        isTotal={true}
      />
    )

    const input = screen.getByDisplayValue('720')
    const container = input.closest('div')

    expect(container).toHaveClass('bg-red-50')
    expect(input).toHaveClass('font-semibold')
  })

  it('has correct className for focus styling', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="15"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('15')
    expect(input).toHaveClass('focus:ring-1', 'focus:ring-red-500')
  })

  it('has unique key based on metric id and month', () => {
    const { rerender } = render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="15"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const initialInput = screen.getByDisplayValue('15')

    // Rerender with different month
    rerender(
      <MetricInput
        metric={mockMetric}
        month="feb"
        value="20"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const updatedInput = screen.getByDisplayValue('20')
    expect(updatedInput).not.toBe(initialInput)
  })

  it('handles numeric and non-numeric values', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="abc"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('abc')
    expect(input).toBeInTheDocument()

    fireEvent.change(input, { target: { value: '123' } })
    expect(mockOnChange).toHaveBeenCalledWith('123')
  })

  it('applies w-full class for proper width', () => {
    render(
      <MetricInput
        metric={mockMetric}
        month="ene"
        value="15"
        onChange={mockOnChange}
        isTotal={false}
      />
    )

    const input = screen.getByDisplayValue('15')
    expect(input).toHaveClass('w-full')
  })
})