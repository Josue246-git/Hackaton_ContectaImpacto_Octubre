import { supabase } from '@/lib/supabase'
import type { PlantillaData } from './fundacionReportes.service'

export class TemplateService {
  private static instance: TemplateService
  private cache: Map<number, PlantillaData> = new Map()

  static getInstance(): TemplateService {
    if (!TemplateService.instance) {
      TemplateService.instance = new TemplateService()
    }
    return TemplateService.instance
  }

  async getFoundationTemplate(foundationId: number = 1): Promise<PlantillaData | null> {
    try {
      // Check cache first
      if (this.cache.has(foundationId)) {
        return this.cache.get(foundationId)!
      }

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

      const templateData = await this.getTemplateData(templateAssociation.id_plantilla)
      if (!templateData) {
        return null
      }

      // Cache the result
      this.cache.set(foundationId, templateData)
      return templateData
    } catch (error) {
      console.error('Error in getFoundationTemplate:', error)
      return null
    }
  }

  private async getTemplateData(templateId: number): Promise<PlantillaData | null> {
    try {
      // Get template data
      const { data: template, error: templateDataError } = await supabase
        .from('Plantilla')
        .select('*')
        .eq('id', templateId)
        .single()

      if (templateDataError) {
        console.error('Error fetching template:', templateDataError)
        return null
      }

      // Get template items with eje information using a single query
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
        .eq('id_plantilla', templateId)

      if (itemsError) {
        console.error('Error fetching template items:', itemsError)
        return null
      }

      // Process items and extract unique ejes
      const { processedItems, ejes } = this.processTemplateItems(items)

      return {
        ...template,
        items: processedItems,
        ejes
      }
    } catch (error) {
      console.error('Error in getTemplateData:', error)
      return null
    }
  }

  private processTemplateItems(items: any[]): { processedItems: any[], ejes: any[] } {
    const ejesMap = new Map<number, any>()

    const processedItems = items.map(item => {
      if (item.Eje) {
        ejesMap.set(item.Eje.id, item.Eje)
      }
      return {
        ...item,
        Eje: undefined
      }
    })

    const ejes = Array.from(ejesMap.values())
    return { processedItems, ejes }
  }

  clearCache(): void {
    this.cache.clear()
  }
}