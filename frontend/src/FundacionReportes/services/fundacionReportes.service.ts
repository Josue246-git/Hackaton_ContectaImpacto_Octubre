import { supabase } from '@/lib/supabase'

export interface PlantillaItemData {
  id: number
  created_at: string
  id_plantilla: number
  nombre: string
  descripcion: string | null
  tipo: string
  eje_id: number | null
  unidad: string | null
  objetivo: number | null
  formula: string | null
}

export interface EjeData {
  id: number
  created_at: string
  descripcion: string
  color: string | null
  name: string | null
}

export interface PlantillaData {
  id: number
  created_at: string
  nombre: string
  descripcion: string | null
  items: PlantillaItemData[]
  ejes: EjeData[]
}

export interface FundacionData {
  id: number
  created_at: string
  nombre: string
  nombre_corto: string | null
  descripcion: string | null
  foto: string | null
}

export const getFoundationTemplate = async (foundationId: number = 1): Promise<PlantillaData | null> => {
  try {
    // Get foundation template association
    const { data: templateAssociation, error: templateError } = await supabase
      .from('PlantillaFundacionBeneficiaria')
      .select('id_plantilla')
      .eq('id_fundacion_beneficiaria', foundationId)
      .single()

    if (templateError) {
      console.error('Error fetching template association:', templateError)
      return null
    }

    if (!templateAssociation) {
      console.error('No template found for foundation:', foundationId)
      return null
    }

    // Get template data
    const { data: template, error: templateDataError } = await supabase
      .from('Plantilla')
      .select('*')
      .eq('id', templateAssociation.id_plantilla)
      .single()

    if (templateDataError) {
      console.error('Error fetching template:', templateDataError)
      return null
    }

    // Get template items with eje information
    const { data: items, error: itemsError } = await supabase
      .from('PlantillaItem')
      .select(`
        *,
        Eje (
          id,
          created_at,
          descripcion,
          color,
          name
        )
      `)
      .eq('id_plantilla', templateAssociation.id_plantilla)

    if (itemsError) {
      console.error('Error fetching template items:', itemsError)
      return null
    }

    // Extract unique ejes from items
    const ejesMap = new Map<number, EjeData>()
    const processedItems = items.map(item => {
      if (item.Eje) {
        ejesMap.set(item.Eje.id, item.Eje)
      }
      return {
        ...item,
        Eje: undefined
      } as PlantillaItemData
    })

    const ejes = Array.from(ejesMap.values())

    return {
      ...template,
      items: processedItems,
      ejes
    }
  } catch (error) {
    console.error('Error in getFoundationTemplate:', error)
    return null
  }
}

export const getFoundationData = async (foundationId: number = 1): Promise<FundacionData | null> => {
  try {
    const { data: foundation, error } = await supabase
      .from('FundacionBeneficiaria')
      .select('*')
      .eq('id', foundationId)
      .single()

    if (error) {
      console.error('Error fetching foundation:', error)
      return null
    }

    return foundation
  } catch (error) {
    console.error('Error in getFoundationData:', error)
    return null
  }
}