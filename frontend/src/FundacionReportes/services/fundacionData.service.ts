import { supabase } from '@/lib/supabase'
import type { FundacionData } from './fundacionReportes.service'

export class FoundationDataService {
  private static instance: FoundationDataService
  private cache: Map<number, FundacionData> = new Map()

  static getInstance(): FoundationDataService {
    if (!FoundationDataService.instance) {
      FoundationDataService.instance = new FoundationDataService()
    }
    return FoundationDataService.instance
  }

  async getFoundationData(foundationId: number = 1): Promise<FundacionData | null> {
    try {
      // Check cache first
      if (this.cache.has(foundationId)) {
        return this.cache.get(foundationId)!
      }

      const { data: foundation, error } = await supabase
        .from('FundacionBeneficiaria')
        .select('*')
        .eq('id', foundationId)
        .single()

      if (error) {
        console.error('Error fetching foundation:', error)
        return null
      }

      // Cache the result
      this.cache.set(foundationId, foundation)
      return foundation
    } catch (error) {
      console.error('Error in getFoundationData:', error)
      return null
    }
  }

  clearCache(): void {
    this.cache.clear()
  }
}