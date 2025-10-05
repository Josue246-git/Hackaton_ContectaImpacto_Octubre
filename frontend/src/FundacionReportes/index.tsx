'use client'
import { useState, useMemo } from 'react';
import TitleFundacionReportes from './components/TitleFundacionReportes';
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Save, Download, ChevronDown, ChevronRight, Copy, Trash2 } from 'lucide-react'
import { useReactTable, getCoreRowModel, getExpandedRowModel, type ColumnDef, flexRender } from '@tanstack/react-table'

interface MetricColumn {
  id: string
  axisName: string
  metricName: string
  values: {
    ene: string
    feb: string
    mar: string
    abr: string
    may: string
    jun: string
    jul: string
    ago: string
    sep: string
    oct: string
    nov: string
    dic: string
    total: string
  }
}

interface AxisGroup {
  id: string
  name: string
  metrics: MetricColumn[]
  expanded: boolean
}

interface MonthData {
  month: string
  label: string
  [key: string]: string
}

const FundacionReportes = () => {
    const [year, setYear] = useState("2024")
  const [organization, setOrganization] = useState("BAAC - BAA CUENCA")

  const [axisGroups, setAxisGroups] = useState<AxisGroup[]>([
    {
      id: "1",
      name: "Indicador de Prevención de Inseguridad Ciudadana",
      expanded: true,
      metrics: [
        {
          id: "1-1",
          axisName: "Indicador de Prevención de Inseguridad Ciudadana",
          metricName: "Familias Beneficiadas",
          values: {
            ene: "100",
            feb: "105",
            mar: "110",
            abr: "115",
            may: "120",
            jun: "125",
            jul: "130",
            ago: "135",
            sep: "140",
            oct: "145",
            nov: "150",
            dic: "155",
            total: "1530",
          },
        },
        {
          id: "1-2",
          axisName: "Indicador de Prevención de Inseguridad Ciudadana",
          metricName: "Personas Atendidas",
          values: {
            ene: "350",
            feb: "360",
            mar: "370",
            abr: "380",
            may: "390",
            jun: "400",
            jul: "410",
            ago: "420",
            sep: "430",
            oct: "440",
            nov: "450",
            dic: "460",
            total: "4860",
          },
        },
        {
          id: "1-3",
          axisName: "Indicador de Prevención de Inseguridad Ciudadana",
          metricName: "Eventos de Prevención",
          values: {
            ene: "1",
            feb: "1",
            mar: "1",
            abr: "1",
            may: "1",
            jun: "1",
            jul: "1",
            ago: "1",
            sep: "1",
            oct: "1",
            nov: "1",
            dic: "1",
            total: "12",
          },
        },
      ],
    },
    {
      id: "2",
      name: "Seguridad Alimentaria",
      expanded: true,
      metrics: [
        {
          id: "2-1",
          axisName: "Seguridad Alimentaria",
          metricName: "Total Raciones Entregadas",
          values: {
            ene: "1000",
            feb: "1050",
            mar: "1100",
            abr: "1150",
            may: "1200",
            jun: "1250",
            jul: "1300",
            ago: "1350",
            sep: "1400",
            oct: "1450",
            nov: "1500",
            dic: "1550",
            total: "15300",
          },
        },
        {
          id: "2-2",
          axisName: "Seguridad Alimentaria",
          metricName: "% Recuperación de Alimentos",
          values: {
            ene: "82",
            feb: "83",
            mar: "84",
            abr: "85",
            may: "85",
            jun: "86",
            jul: "87",
            ago: "87",
            sep: "88",
            oct: "88",
            nov: "89",
            dic: "90",
            total: "86",
          },
        },
        {
          id: "2-3",
          axisName: "Seguridad Alimentaria",
          metricName: "Toneladas de Alimentos",
          values: {
            ene: "0.2",
            feb: "0.21",
            mar: "0.22",
            abr: "0.23",
            may: "0.24",
            jun: "0.25",
            jul: "0.26",
            ago: "0.27",
            sep: "0.28",
            oct: "0.29",
            nov: "0.30",
            dic: "0.31",
            total: "3.06",
          },
        },
      ],
    },
    {
      id: "3",
      name: "Educación y Desarrollo Infantil",
      expanded: true,
      metrics: [
        {
          id: "3-1",
          axisName: "Educación y Desarrollo Infantil",
          metricName: "Niños y Niñas Alcanzados",
          values: {
            ene: "70",
            feb: "72",
            mar: "74",
            abr: "76",
            may: "78",
            jun: "80",
            jul: "82",
            ago: "84",
            sep: "86",
            oct: "88",
            nov: "90",
            dic: "92",
            total: "972",
          },
        },
        {
          id: "3-2",
          axisName: "Educación y Desarrollo Infantil",
          metricName: "Tutorías Realizadas",
          values: {
            ene: "35",
            feb: "37",
            mar: "39",
            abr: "41",
            may: "43",
            jun: "45",
            jul: "47",
            ago: "49",
            sep: "51",
            oct: "53",
            nov: "55",
            dic: "57",
            total: "552",
          },
        },
        {
          id: "3-3",
          axisName: "Educación y Desarrollo Infantil",
          metricName: "Material Educativo Entregado",
          values: {
            ene: "95",
            feb: "98",
            mar: "100",
            abr: "102",
            may: "105",
            jun: "108",
            jul: "110",
            ago: "112",
            sep: "115",
            oct: "118",
            nov: "120",
            dic: "122",
            total: "1305",
          },
        },
      ],
    },
    {
      id: "4",
      name: "Participación Comunitaria",
      expanded: true,
      metrics: [
        {
          id: "4-1",
          axisName: "Participación Comunitaria",
          metricName: "Voluntarios Involucrados",
          values: {
            ene: "12",
            feb: "12",
            mar: "13",
            abr: "13",
            may: "14",
            jun: "14",
            jul: "15",
            ago: "15",
            sep: "16",
            oct: "16",
            nov: "17",
            dic: "17",
            total: "174",
          },
        },
        {
          id: "4-2",
          axisName: "Participación Comunitaria",
          metricName: "Horas de Voluntariado",
          values: {
            ene: "260",
            feb: "265",
            mar: "270",
            abr: "275",
            may: "280",
            jun: "285",
            jul: "290",
            ago: "295",
            sep: "300",
            oct: "305",
            nov: "310",
            dic: "315",
            total: "3450",
          },
        },
      ],
    },
  ])

  const toggleAxis = (axisId: string) => {
    setAxisGroups(axisGroups.map((group) => (group.id === axisId ? { ...group, expanded: !group.expanded } : group)))
  }

  const handleValueChange = (axisId: string, metricId: string, month: string, newValue: string) => {
    setAxisGroups(
      axisGroups.map((group) =>
        group.id === axisId
          ? {
              ...group,
              metrics: group.metrics.map((metric) =>
                metric.id === metricId
                  ? {
                      ...metric,
                      values: { ...metric.values, [month]: newValue },
                    }
                  : metric,
              ),
            }
          : group,
      ),
    )
  }

  const handleMetricNameChange = (axisId: string, metricId: string, newName: string) => {
    setAxisGroups(
      axisGroups.map((group) =>
        group.id === axisId
          ? {
              ...group,
              metrics: group.metrics.map((metric) =>
                metric.id === metricId ? { ...metric, metricName: newName } : metric,
              ),
            }
          : group,
      ),
    )
  }

  const duplicateMetric = (axisId: string, metricId: string) => {
    setAxisGroups(
      axisGroups.map((group) => {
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
      }),
    )
  }

  const deleteMetric = (axisId: string, metricId: string) => {
    setAxisGroups(
      axisGroups.map((group) =>
        group.id === axisId
          ? {
              ...group,
              metrics: group.metrics.filter((m) => m.id !== metricId),
            }
          : group,
      ),
    )
  }

  const handleSave = () => {
    console.log("Guardando cambios...", { year, organization, axisGroups })
    alert("Cambios guardados exitosamente")
  }

  const handleExport = () => {
    console.log("Exportando a Excel...")
    alert("Exportando reporte a Excel...")
  }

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

    const data: MonthData[] = months.map((month) => {
      const row: MonthData = {
        month: month.key,
        label: month.label,
      }

      axisGroups.forEach((group) => {
        if (group.expanded) {
          group.metrics.forEach((metric) => {
            row[metric.id] = metric.values[month.key as keyof typeof metric.values]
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
          totalRow[metric.id] = metric.values.total
        })
      }
    })

    data.push(totalRow)

    return data
  }, [axisGroups])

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
              <div className="flex flex-col gap-1">
                <Input
                  type="text"
                  value={metric.metricName}
                  onChange={(e) => {
                    handleMetricNameChange(group.id, metric.id, e.target.value)
                  }}
                  className="w-full border-0 focus:ring-1 focus:ring-white text-center bg-transparent px-1 py-0 h-7 text-xs text-white font-semibold"
                />
                <div className="flex gap-1 justify-center">
                  <button
                    onClick={() => duplicateMetric(group.id, metric.id)}
                    className="p-1 hover:bg-gray-500 rounded"
                    title="Duplicar"
                  >
                    <Copy className="h-3 w-3 text-white" />
                  </button>
                  <button
                    onClick={() => deleteMetric(group.id, metric.id)}
                    className="p-1 hover:bg-red-500 rounded"
                    title="Eliminar"
                  >
                    <Trash2 className="h-3 w-3 text-white" />
                  </button>
                </div>
              </div>
            ),
            cell: ({ row }) => {
              const isTotal = row.original.month === "total"
              return (
                <div className={`border border-gray-300 px-1 py-1 ${isTotal ? "bg-red-50" : ""}`}>
                  <Input
                    type="text"
                    value={row.original[metric.id] || ""}
                    onChange={(e) => {
                      handleValueChange(group.id, metric.id, row.original.month, e.target.value)
                    }}
                    className={`w-full border-0 focus:ring-1 focus:ring-red-500 text-center bg-transparent px-1 py-0 h-7 text-sm ${isTotal ? "font-semibold" : ""}`}
                  />
                </div>
              )
            },
          })
        })
      }
    })

    return cols
  }, [axisGroups])

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  })

  const allVisibleMetrics = axisGroups.flatMap((group) => (group.expanded ? group.metrics : []))

  return (
    <section>
      <TitleFundacionReportes />
      <article>
        <div className="min-h-screen bg-gray-100">
          <div className="max-w-[1800px] mx-auto p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-200">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Reporte año{" "}
                  <Input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="inline-block w-20 mx-1 text-center font-bold border-gray-300"
                  />{" "}
                  <span className="text-red-600">{organization}</span>
                </h1>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleExport} variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  EXCEL
                </Button>
                <Button onClick={handleSave} className="bg-red-600 hover:bg-red-700 text-white" size="sm">
                  <Save className="mr-2 h-4 w-4" />
                  GUARDAR
                </Button>
              </div>
            </div>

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
                            onClick={() => toggleAxis(group.id)}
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
          </div>
        </div>
      </article>
    </section>
  );
};

export default FundacionReportes;