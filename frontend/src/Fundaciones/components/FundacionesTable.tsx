import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Pagination } from '@/components/ui/pagination'
import { Edit, Trash2 } from 'lucide-react'
import { FundacionBeneficiaria } from '@/lib/database.types'

interface FundacionesTableProps {
  fundaciones: FundacionBeneficiaria[]
  page: number
  rowsPerPage: number
  onPageChange: (page: number) => void
  onEdit: (fundacion: FundacionBeneficiaria) => void
  onDelete: (fundacion: FundacionBeneficiaria) => void
}

export const FundacionesTable: React.FC<FundacionesTableProps> = ({
  fundaciones,
  page,
  rowsPerPage,
  onPageChange,
  onEdit,
  onDelete
}) => {
  const pages = Math.ceil(fundaciones.length / rowsPerPage)
  const items = fundaciones.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Nombre Corto</TableHead>
              <TableHead>Fecha de Creación</TableHead>
              <TableHead className="text-center">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No hay fundaciones registradas
                </TableCell>
              </TableRow>
            ) : (
              items.map((fundacion) => (
                <TableRow key={fundacion.id}>
                  <TableCell>
                    <code className="bg-muted px-2 py-1 rounded text-sm">
                      {fundacion.id}
                    </code>
                  </TableCell>
                  <TableCell className="font-medium">{fundacion.nombre}</TableCell>
                  <TableCell>
                    {fundacion.nombre_corto ? (
                      <code className="bg-secondary/20 px-2 py-1 rounded text-sm">
                        {fundacion.nombre_corto}
                      </code>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {new Date(fundacion.created_at).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onEdit(fundacion)}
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
                            onClick={() => onDelete(fundacion)}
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
