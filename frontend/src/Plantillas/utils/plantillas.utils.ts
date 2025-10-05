import { PlantillaWithRelations } from '../services/plantillas.service'

export const filterPlantillas = (
  plantillas: PlantillaWithRelations[],
  searchTerm: string
): PlantillaWithRelations[] => {
  if (!searchTerm.trim()) return plantillas

  const lowerSearchTerm = searchTerm.toLowerCase()

  return plantillas.filter(plantilla =>
    plantilla.nombre.toLowerCase().includes(lowerSearchTerm) ||
    (plantilla.descripcion && plantilla.descripcion.toLowerCase().includes(lowerSearchTerm))
  )
}
