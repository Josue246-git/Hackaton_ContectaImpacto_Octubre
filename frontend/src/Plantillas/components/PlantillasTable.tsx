import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Edit, Trash2, Eye, Copy } from 'lucide-react'
import { PlantillaWithRelations } from '../services/plantillas.service'

interface PlantillasTableProps {
  plantillas: PlantillaWithRelations[]
  page: number
  rowsPerPage: number
  onPageChange: (page: number) => void
  onEdit: (plantilla: PlantillaWithRelations) => void
  onDelete: (plantilla: PlantillaWithRelations) => void
  onClone: (plantilla: PlantillaWithRelations) => void
  onView?: (plantilla: PlantillaWithRelations) => void
}

export const PlantillasTable: React.FC<PlantillasTableProps> = ({
  plantillas,
  page,
  rowsPerPage,
  onPageChange,
  onEdit,
  onDelete,
  onClone,
  onView
}) => {
  const router = useRouter()
  const pages = Math.ceil(plantillas.length / rowsPerPage)
  const items = plantillas.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Fundaciones asignadas</TableHead>
              <TableHead>Fecha de Creación</TableHead>
              <TableHead className="text-center">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                  No hay plantillas registradas
                </TableCell>
              </TableRow>
            ) : (
              items.map((plantilla) => (
                <TableRow key={plantilla.id}>
                  <TableCell className="font-medium">
                    <span
                      className="cursor-pointer hover:text-primary hover:underline transition-colors"
                      onClick={(e) => {
                        e.stopPropagation()
                        console.log('Navigating to:', `/plantillas/${plantilla.id}`)
                        router.push(`/plantillas/${plantilla.id}`)
                      }}
                    >
                      {plantilla.nombre}
                    </span>
                  </TableCell>
                  <TableCell>
                    {plantilla.PlantillaFundacionBeneficiaria && plantilla.PlantillaFundacionBeneficiaria.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {plantilla.PlantillaFundacionBeneficiaria.map((relacion) => (
                          <Badge
                            key={relacion.id_fundacion_beneficiaria}
                            variant="secondary"
                            className="text-xs"
                          >
                            {relacion.FundacionBeneficiaria.nombre_corto || relacion.FundacionBeneficiaria.nombre}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">Sin asignaciones</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {new Date(plantilla.created_at).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center gap-2">
                      {onView && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onView(plantilla)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Ver detalles</TooltipContent>
                        </Tooltip>
                      )}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onClone(plantilla)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Clonar</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onEdit(plantilla)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Editar</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => onDelete(plantilla)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Eliminar</TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
            >
              Anterior
            </Button>
            <span className="flex items-center px-4 text-sm">
              Página {page} de {pages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={page === pages}
            >
              Siguiente
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
