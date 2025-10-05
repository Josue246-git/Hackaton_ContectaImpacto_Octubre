import { describe, it, expect, beforeEach, vi } from 'vitest'
import { FoundationDataService } from '../../FundacionReportes/services/fundacionData.service'
import { supabase } from '@/lib/supabase'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: vi.fn()
  }
}))

describe('FoundationDataService', () => {
  let foundationDataService: FoundationDataService
  let mockSupabaseFrom: any

  beforeEach(() => {
    vi.clearAllMocks()
    foundationDataService = FoundationDataService.getInstance()
    mockSupabaseFrom = {
      select: vi.fn(),
      eq: vi.fn(),
      single: vi.fn()
    }
    ;(supabase.from as any).mockReturnValue(mockSupabaseFrom)
  })

  describe('getFoundationData', () => {
    it('should return foundation data when found', async () => {
      const mockFoundationData = {
        id: 1,
        nombre: 'Test Foundation',
        nombre_corto: 'TF',
        descripcion: 'Test description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockSupabaseFrom.select.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.eq.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.single.mockResolvedValue({
        data: mockFoundationData,
        error: null
      })

      const result = await foundationDataService.getFoundationData(1)

      expect(result).toEqual(mockFoundationData)
      expect(supabase.from).toHaveBeenCalledWith('FundacionBeneficiaria')
      expect(mockSupabaseFrom.select).toHaveBeenCalledWith('*')
      expect(mockSupabaseFrom.eq).toHaveBeenCalledWith('id', 1)
      expect(mockSupabaseFrom.single).toHaveBeenCalled()
    })

    it('should return null when foundation not found', async () => {
      mockSupabaseFrom.select.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.eq.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.single.mockResolvedValue({
        data: null,
        error: { message: 'Not found' }
      })

      const result = await foundationDataService.getFoundationData(2)

      expect(result).toBeNull()
    })

    it('should handle database errors gracefully', async () => {
      mockSupabaseFrom.select.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.eq.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.single.mockRejectedValue(new Error('Database connection failed'))

      const result = await foundationDataService.getFoundationData(3)

      expect(result).toBeNull()
    })

    it('should cache results', async () => {
      const mockFoundationData = {
        id: 4,
        nombre: 'Test Foundation',
        nombre_corto: 'TF',
        descripcion: 'Test description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockSupabaseFrom.select.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.eq.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.single.mockResolvedValue({
        data: mockFoundationData,
        error: null
      })

      // First call
      const result1 = await foundationDataService.getFoundationData(4)
      expect(result1).toEqual(mockFoundationData)

      // Second call should use cache
      const result2 = await foundationDataService.getFoundationData(4)
      expect(result2).toEqual(mockFoundationData)

      // Should only call database once
      expect(mockSupabaseFrom.single).toHaveBeenCalledTimes(1)
    })
  })

  describe('clearCache', () => {
    it('should clear the cache', async () => {
      const mockFoundationData = {
        id: 5,
        nombre: 'Test Foundation',
        nombre_corto: 'TF',
        descripcion: 'Test description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockSupabaseFrom.select.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.eq.mockReturnValue(mockSupabaseFrom)
      mockSupabaseFrom.single.mockResolvedValue({
        data: mockFoundationData,
        error: null
      })

      // First call
      await foundationDataService.getFoundationData(5)

      // Clear cache
      foundationDataService.clearCache()

      // Second call should hit database again
      await foundationDataService.getFoundationData(5)

      expect(mockSupabaseFrom.single).toHaveBeenCalledTimes(2)
    })
  })
})