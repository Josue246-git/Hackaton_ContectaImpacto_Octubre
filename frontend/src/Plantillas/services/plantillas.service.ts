import { plantillasAPI, plantillaItemsAPI } from '@/lib/api'
import { Plantilla, TablesInsert } from '@/lib/database.types'

interface CreatePlantillaData {
  nombre: string
  descripcion: string | null
}

interface UpdatePlantillaData {
  nombre: string
  descripcion: string | null
}

interface PlantillaWithItems extends Plantilla {
  items?: Array<{
    id: string
    nombre: string
    tipo: string
    eje_id: number | null
  }>
}

export const plantillasService = {
  async getAll(): Promise<Plantilla[]> {
    const { data, error } = await plantillasAPI.getAll()
    if (error) throw error
    return (data || []) as Plantilla[]
  },

  async create(plantillaData: CreatePlantillaData, items?: Array<{nombre: string, tipo: string, eje_id: number | null}>): Promise<void> {
    // Create plantilla
    const { data: plantilla, error: plantillaError } = await plantillasAPI.create(plantillaData)
    if (plantillaError) throw plantillaError

    // Create items if provided (filter out empty items)
    if (items && items.length > 0 && plantilla) {
      const validItems = items.filter(item => item.nombre.trim() !== '')

      for (const item of validItems) {
        const { error: itemError } = await plantillaItemsAPI.create({
          id_plantilla: plantilla.id,
          nombre: item.nombre.trim(),
          tipo: item.tipo,
          eje_id: item.eje_id,
          descripcion: null
        })
        if (itemError) throw itemError
      }
    }
  },

  async update(id: number, plantillaData: UpdatePlantillaData): Promise<void> {
    const { error } = await plantillasAPI.update(id, plantillaData)
    if (error) throw error
  },

  async delete(id: number): Promise<void> {
    const { error } = await plantillasAPI.delete(id)
    if (error) throw error
  }
}
