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
      console.log('🔍 Looking for template for foundation:', foundationId)

      // Check cache first
      if (this.cache.has(foundationId)) {
        console.log('✅ Template found in cache')
        return this.cache.get(foundationId)!
      }

      // Get foundation template associations (can be multiple)
      const { data: templateAssociations, error: templateError } = await supabase
        .from('PlantillaFundacionBeneficiaria')
        .select('id_plantilla, created_at')
        .eq('id_fundacion_beneficiaria', foundationId)
        .order('created_at', { ascending: false })

      if (templateError) {
        console.log('⚠️ Error fetching template associations:', templateError)
        return null
      }

      console.log('📋 Template associations found:', templateAssociations)
      console.log('📋 Associations count:', templateAssociations?.length)

      if (!templateAssociations || templateAssociations.length === 0) {
        console.log('❌ No templates found for foundation:', foundationId)
        return null
      }

      // Get the most recent template (first in descending order)
      const latestTemplate = templateAssociations[0]
      console.log('🔄 Getting template data for id:', latestTemplate.id_plantilla)
      
      // First, check if this template has items
      const { data: itemsCheck, error: itemsCheckError } = await supabase
        .from('PlantillaItem')
        .select('id')
        .eq('id_plantilla', latestTemplate.id_plantilla)
        .limit(1)

      if (itemsCheckError) {
        console.log('⚠️ Error checking template items:', itemsCheckError)
      } else {
        console.log('� Template items check result:', itemsCheck?.length || 0, 'items found')
      }

      // If current template has no items, try to find one that does
      let templateToUse = latestTemplate
      if (!itemsCheck || itemsCheck.length === 0) {
        console.log('🔍 Current template has no items, searching for template with items...')
        
        for (const association of templateAssociations) {
          const { data: checkItems } = await supabase
            .from('PlantillaItem')
            .select('id')
            .eq('id_plantilla', association.id_plantilla)
            .limit(1)
          
          if (checkItems && checkItems.length > 0) {
            console.log(`✅ Found template with items: ${association.id_plantilla}`)
            templateToUse = association
            break
          }
        }
      }

      console.log('🎯 Final template to use:', templateToUse.id_plantilla)
      const templateData = await this.getTemplateData(templateToUse.id_plantilla)
      if (!templateData) {
        console.log('❌ Failed to get template data')
        return null
      }

      console.log('✅ Template data loaded successfully, caching...')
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
      console.log('🔍 Getting template data for templateId:', templateId)
      
      // Get template data
      const { data: template, error: templateDataError } = await supabase
        .from('Plantilla')
        .select('*')
        .eq('id', templateId)
        .single()

      if (templateDataError) {
        console.error('❌ Error fetching template:', templateDataError)
        return null
      }

      console.log('✅ Template basic data loaded:', template)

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
        console.error('❌ Error fetching template items:', itemsError)
        return null
      }

      console.log('📊 Template items raw data:', items)
      console.log('📊 Items count from query:', items?.length || 0)

      // Process items and extract unique ejes
      const { processedItems, ejes } = this.processTemplateItems(items || [])

      console.log('📊 Processed items:', processedItems)
      console.log('📊 Extracted ejes:', ejes)

      const result = {
        ...template,
        items: processedItems,
        ejes
      }

      console.log('🎯 Final template data result:', {
        ...result,
        items: result.items.map(item => ({ id: item.id, nombre: item.nombre, eje_id: item.eje_id }))
      })

      return result
    } catch (error) {
      console.error('❌ Error in getTemplateData:', error)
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