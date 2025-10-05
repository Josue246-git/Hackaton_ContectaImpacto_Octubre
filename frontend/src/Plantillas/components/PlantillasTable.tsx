import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Pagination } from '@/components/ui/pagination'
import { Edit, Trash2, Eye } from 'lucide-react'
import { Plantilla } from '@/lib/database.types'

interface PlantillasTableProps {
  plantillas: Plantilla[]
  page: number
  rowsPerPage: number
  onPageChange: (page: number) => void
  onEdit: (plantilla: Plantilla) => void
  onDelete: (plantilla: Plantilla) => void
  onView?: (plantilla: Plantilla) => void
}

export const PlantillasTable: React.FC<PlantillasTableProps> = ({
  plantillas,
  page,
  rowsPerPage,
  onPageChange,
  onEdit,
  onDelete,
  onView
}) => {
  const pages = Math.ceil(plantillas.length / rowsPerPage)
  const items = plantillas.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead>Fecha de Creación</TableHead>
              <TableHead className="text-center">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No hay plantillas registradas
                </TableCell>
              </TableRow>
            ) : (
              items.map((plantilla) => (
                <TableRow key={plantilla.id}>
                  <TableCell>
                    <code className="bg-muted px-2 py-1 rounded text-sm">
                      {plantilla.id}
                    </code>
                  </TableCell>
                  <TableCell className="font-medium">{plantilla.nombre}</TableCell>
                  <TableCell>
                    {plantilla.descripcion ? (
                      <span className="text-sm text-muted-foreground line-clamp-2">
                        {plantilla.descripcion}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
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
          <div className="flex justify-center mt-6">
            <Pagination
              total={pages}
              page={page}
              onChange={onPageChange}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
