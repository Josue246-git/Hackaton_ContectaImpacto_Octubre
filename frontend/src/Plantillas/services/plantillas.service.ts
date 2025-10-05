import { plantillasAPI, plantillaItemsAPI } from '@/lib/api'
import { Plantilla, TablesInsert, FundacionBeneficiaria } from '@/lib/database.types'

interface CreatePlantillaData {
  nombre: string
  descripcion: string | null
}

interface UpdatePlantillaData {
  nombre: string
  descripcion: string | null
}

export interface PlantillaWithRelations extends Plantilla {
  PlantillaItem?: Array<{
    id: number
    nombre: string
    tipo: string
    eje_id: number | null
  }>
  PlantillaFundacionBeneficiaria?: Array<{
    id_plantilla: number
    id_fundacion_beneficiaria: number
    FundacionBeneficiaria: FundacionBeneficiaria
  }>
}

export const plantillasService = {
  async getAll(): Promise<PlantillaWithRelations[]> {
    const { data, error } = await plantillasAPI.getAll()
    if (error) throw error
    return (data || []) as PlantillaWithRelations[]
  },

  async create(plantillaData: CreatePlantillaData, items?: Array<{nombre: string, tipo: string, eje_id: number | null}>, fundacionesIds?: number[]): Promise<void> {
    // Create plantilla
    const { data: plantilla, error: plantillaError } = await plantillasAPI.create(plantillaData)
    if (plantillaError) throw plantillaError

    if (!plantilla) return

    // Create items if provided (filter out empty items)
    if (items && items.length > 0) {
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

    // Assign to fundaciones if provided
    if (fundacionesIds && fundacionesIds.length > 0) {
      const { plantillaFundacionAPI } = await import('@/lib/api')

      for (const fundacionId of fundacionesIds) {
        const { error: assignError } = await plantillaFundacionAPI.create({
          id_plantilla: plantilla.id,
          id_fundacion_beneficiaria: fundacionId
        })
        if (assignError) throw assignError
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
