import { Plantilla } from '@/lib/database.types'

export const filterPlantillas = (
  plantillas: Plantilla[],
  searchTerm: string
): Plantilla[] => {
  if (!searchTerm.trim()) return plantillas

  const lowerSearchTerm = searchTerm.toLowerCase()

  return plantillas.filter(plantilla =>
    plantilla.nombre.toLowerCase().includes(lowerSearchTerm) ||
    (plantilla.descripcion && plantilla.descripcion.toLowerCase().includes(lowerSearchTerm))
  )
}
