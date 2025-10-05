import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MetricActions } from '../../FundacionReportes/components/MetricActions'

describe('MetricActions', () => {
  const mockOnDuplicate = vi.fn()
  const mockOnDelete = vi.fn()

  beforeEach(() => {
    mockOnDuplicate.mockClear()
    mockOnDelete.mockClear()
  })

  it('renders metric name correctly', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Métrica de Prueba"
      />
    )

    const metricNameElement = screen.getByText('Métrica de Prueba')
    expect(metricNameElement).toBeInTheDocument()
    expect(metricNameElement).toHaveClass('text-center', 'text-white', 'font-semibold', 'text-xs', 'px-2', 'py-1')
  })

  it('renders duplicate button with correct icon', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const duplicateButton = screen.getByTitle('Duplicar')
    expect(duplicateButton).toBeInTheDocument()
    expect(duplicateButton).toHaveClass('p-1', 'hover:bg-gray-500', 'rounded')
  })

  it('renders delete button with correct icon', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const deleteButton = screen.getByTitle('Eliminar')
    expect(deleteButton).toBeInTheDocument()
    expect(deleteButton).toHaveClass('p-1', 'hover:bg-red-500', 'rounded')
  })

  it('calls onDuplicate when duplicate button is clicked', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const duplicateButton = screen.getByTitle('Duplicar')
    fireEvent.click(duplicateButton)

    expect(mockOnDuplicate).toHaveBeenCalledTimes(1)
    expect(mockOnDelete).not.toHaveBeenCalled()
  })

  it('calls onDelete when delete button is clicked', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const deleteButton = screen.getByTitle('Eliminar')
    fireEvent.click(deleteButton)

    expect(mockOnDelete).toHaveBeenCalledTimes(1)
    expect(mockOnDuplicate).not.toHaveBeenCalled()
  })

  it('has correct container structure', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const container = screen.getByText('Test Metric').closest('.flex.flex-col')
    expect(container).toHaveClass('flex', 'flex-col', 'gap-1')

    const actionsContainer = container?.querySelector('.flex.gap-1.justify-center')
    expect(actionsContainer).toBeInTheDocument()
    expect(actionsContainer).toHaveClass('flex', 'gap-1', 'justify-center')
  })

  it('handles long metric names', () => {
    const longMetricName = 'Esta es una métrica con un nombre muy largo que debería ser manejado correctamente'

    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName={longMetricName}
      />
    )

    const metricNameElement = screen.getByText(longMetricName)
    expect(metricNameElement).toBeInTheDocument()
    expect(metricNameElement).toHaveClass('text-xs') // Should still have small text size
  })

  it('handles special characters in metric names', () => {
    const specialMetricName = 'Métrica con ñ y áéíóú'

    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName={specialMetricName}
      />
    )

    const metricNameElement = screen.getByText(specialMetricName)
    expect(metricNameElement).toBeInTheDocument()
  })

  it('applies correct spacing between elements', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const container = screen.getByText('Test Metric').closest('.flex.flex-col')
    expect(container).toHaveClass('gap-1')

    const actionsContainer = container?.querySelector('.flex.gap-1.justify-center')
    expect(actionsContainer).toHaveClass('gap-1')
  })

  it('has correct button styling', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName="Test Metric"
      />
    )

    const buttons = screen.getAllByRole('button')
    buttons.forEach(button => {
      expect(button).toHaveClass('p-1', 'rounded')
    })
  })

  it('handles empty metric name', () => {
    render(
      <MetricActions
        onDuplicate={mockOnDuplicate}
        onDelete={mockOnDelete}
        metricName=""
      />
    )

    const metricNameElement = screen.getByText('', { selector: '.text-center.text-white.font-semibold.text-xs' })
    expect(metricNameElement).toBeInTheDocument()
    expect(metricNameElement).toHaveClass('text-center', 'text-white', 'font-semibold', 'text-xs', 'px-2', 'py-1')
  })
})