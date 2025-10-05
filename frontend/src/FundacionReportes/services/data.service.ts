import { FoundationDataService } from './fundacionData.service'
import { TemplateService } from './template.service'
import type { FundacionData, PlantillaData } from './fundacionReportes.service'

export class DataService {
  private foundationService: FoundationDataService
  private templateService: TemplateService

  constructor() {
    this.foundationService = FoundationDataService.getInstance()
    this.templateService = TemplateService.getInstance()
  }

  async getFoundationData(foundationId: number = 1): Promise<FundacionData | null> {
    return this.foundationService.getFoundationData(foundationId)
  }

  async getFoundationTemplate(foundationId: number = 1): Promise<PlantillaData | null> {
    return this.templateService.getFoundationTemplate(foundationId)
  }

  async getCompleteFoundationData(foundationId: number = 1): Promise<{
    foundation: FundacionData | null
    template: PlantillaData | null
  }> {
    console.log('🔄 Getting complete foundation data for:', foundationId)

    const [foundation, template] = await Promise.all([
      this.getFoundationData(foundationId),
      this.getFoundationTemplate(foundationId)
    ])

    console.log('📊 Data service results:', {
      foundation: foundation ? `found: ${foundation.nombre}` : 'null',
      template: template ? `found: ${template.nombre}` : 'null'
    })

    return { foundation, template }
  }

  clearCache(): void {
    this.foundationService.clearCache()
    this.templateService.clearCache()
  }
}

export const dataService = new DataService()