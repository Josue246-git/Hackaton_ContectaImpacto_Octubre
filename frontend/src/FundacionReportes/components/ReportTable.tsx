import React, { useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useReactTable, getCoreRowModel, getExpandedRowModel, type ColumnDef, flexRender } from '@tanstack/react-table'
import type { AxisGroup, MonthData, MetricColumn } from '../services/fundacionReportes.service'
import { MetricInput } from './MetricInput'
import { CalculatedMetricCell } from './CalculatedMetricCell'
import { MetricActions } from './MetricActions'

interface ReportTableProps {
  axisGroups: AxisGroup[]
  inputValues: Record<string, string>
  calculateCalculatedMetric: (metric: MetricColumn, month: string) => string
  calculateMetricValues: (metric: MetricColumn, allMetrics: MetricColumn[]) => string
  onInputChange: (metricId: string, month: string, value: string) => void
  onToggleAxis: (axisId: string) => void
}

export const ReportTable: React.FC<ReportTableProps> = React.memo(({
  axisGroups,
  inputValues,
  calculateCalculatedMetric,
  calculateMetricValues,
  onInputChange,
  onToggleAxis
}) => {
  console.log('📊 ReportTable renderizado:', {
    inputValuesKeys: Object.keys(inputValues),
    axisGroupsLength: axisGroups.length
  })
  const tableData = useMemo<MonthData[]>(() => {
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

    const allData: MonthData[] = months.map((month) => {
      const row: MonthData = {
        month: month.key,
        label: month.label,
      }

      axisGroups.forEach((group) => {
        if (group.expanded) {
          group.metrics.forEach((metric) => {
            const inputKey = `${metric.id}-${month.key}`
            const inputValue = inputValues[inputKey]
            row[metric.id] = inputValue !== undefined ? inputValue : metric.values[month.key as keyof typeof metric.values]
          })
        }
      })

      return row
    })

    // Find the last row with data
    let lastFilledRowIndex = -1
    for (let i = allData.length - 1; i >= 0; i--) {
      const row = allData[i]
      const hasData = Object.entries(row).some(([key, value]) => {
        if (key === 'month' || key === 'label') return false
        return value !== '' && value !== undefined
      })
      if (hasData) {
        lastFilledRowIndex = i
        break
      }
    }

    // Keep all rows up to and including one row after the last filled row
    const data = lastFilledRowIndex === -1
      ? allData.slice(0, 1) // If no data, show only first row
      : allData.slice(0, Math.min(lastFilledRowIndex + 2, allData.length))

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
  }, [axisGroups, inputValues, calculateMetricValues])

  const columns = useMemo<ColumnDef<MonthData>[]>(() => {
    const cols: ColumnDef<MonthData>[] = [
      {
        accessorKey: "label",
        header: "PERIODO",
        cell: ({ row }) => {
          const isTotal = row.original.month === "total"
          return (
            <div
              className={`font-semibold text-gray-700 ${isTotal ? "bg-red-100" : "bg-gray-100"} px-3 py-2 border border-gray-300`}
            >
              {row.original.label}
            </div>
          )
        },
      },
    ]

    axisGroups.forEach((group) => {
      if (group.expanded) {
        group.metrics.forEach((metric) => {
          cols.push({
            accessorKey: metric.id,
            header: () => (
              <MetricActions
                metricName={metric.metricName}
              />
            ),
            cell: ({ row }) => {
              const isTotal = row.original.month === "total"

              if (metric.tipo === 'calculated') {
                // For calculated metrics, show calculated value instead of input
                const calculatedValue = calculateCalculatedMetric(metric, row.original.month)
                return (
                  <CalculatedMetricCell
                    metric={metric}
                    month={row.original.month}
                    value={calculatedValue}
                    isTotal={isTotal}
                  />
                )
              } else {
                // For regular metrics, show input
                const inputKey = `${metric.id}-${row.original.month}`
                const currentValue = inputValues[inputKey] || row.original[metric.id] || ""

                return (
                  <MetricInput
                    metric={metric}
                    month={row.original.month}
                    value={currentValue}
                    onChange={(value) => onInputChange(metric.id, row.original.month, value)}
                    isTotal={isTotal}
                  />
                )
              }
            },
          })
        })
      }
    })

    return cols
  }, [axisGroups, calculateCalculatedMetric, calculateMetricValues])

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  })

  return (
    <Card className="bg-white shadow-sm border border-gray-200">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-700 text-white sticky top-0 z-10">
              {/* Group headers row */}
              <tr>
                <th className="border border-gray-400 px-3 py-2 text-left font-semibold w-32">PERIODO</th>
                {axisGroups.map((group) => (
                  <th
                    key={`group-${group.id}`}
                    colSpan={group.expanded ? group.metrics.length : 1}
                    className="border border-gray-400 px-3 py-2 text-center font-semibold bg-gray-600 cursor-pointer hover:bg-gray-500"
                    onClick={() => onToggleAxis(group.id)}
                  >
                    <div className="flex items-center justify-center gap-2">
                      {group.expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      <span>{group.name}</span>
                    </div>
                  </th>
                ))}
              </tr>
              {/* Column headers */}
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className={`border border-gray-400 px-3 py-2 text-center font-semibold bg-gray-600 ${header.column.id !== "label" ? "min-w-[150px]" : ""}`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row, index) => {
                const isTotal = row.original.month === "total"
                return (
                  <tr
                    key={row.id}
                    className={`hover:bg-gray-50 ${isTotal ? "bg-red-50 font-semibold" : index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="p-0">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
})