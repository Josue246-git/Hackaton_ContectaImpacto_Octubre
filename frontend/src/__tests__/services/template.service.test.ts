import { describe, it, expect, beforeEach, vi } from 'vitest'
import { TemplateService } from '../../FundacionReportes/services/template.service'
import { supabase } from '@/lib/supabase'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: vi.fn()
  }
}))

describe('TemplateService', () => {
  let templateService: TemplateService
  let mockSupabaseFrom: any

  beforeEach(() => {
    vi.clearAllMocks()
    templateService = TemplateService.getInstance()
    mockSupabaseFrom = {
      select: vi.fn(),
      eq: vi.fn(),
      single: vi.fn()
    }
    ;(supabase.from as any).mockReturnValue(mockSupabaseFrom)
  })

  describe('getFoundationTemplate', () => {
    it('should return template data when found', async () => {
      const mockTemplateAssociation = {
        id_plantilla: 1
      }

      const mockTemplate = {
        id: 1,
        nombre: 'Test Template',
        descripcion: 'Test template description',
        created_at: '2024-01-01T00:00:00Z'
      }

      const mockItems = [
        {
          id: 1,
          id_plantilla: 1,
          nombre: 'Metric 1',
          descripcion: 'Description 1',
          tipo: 'regular',
          eje_id: 1,
          unidad: 'units',
          objetivo: 100,
          formula: null,
          Eje: {
            id: 1,
            descripcion: 'Eje 1',
            color: '#ff0000',
            name: 'Axis 1',
            created_at: '2024-01-01T00:00:00Z'
          }
        }
      ]

      // Mock template association query
      const mockTemplateAssociationQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplateAssociation,
          error: null
        })
      }

      // Mock template query
      const mockTemplateQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplate,
          error: null
        })
      }

      // Mock items query
      const mockItemsQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockResolvedValue({
          data: mockItems,
          error: null
        })
      }

      // Setup mock chain
      ;(supabase.from as any)
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaFundacionBeneficiaria') {
            return mockTemplateAssociationQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'Plantilla') {
            return mockTemplateQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaItem') {
            return mockItemsQuery
          }
          return mockSupabaseFrom
        })

      const result = await templateService.getFoundationTemplate(1)

      expect(result).toEqual({
        ...mockTemplate,
        items: [
          {
            id: 1,
            id_plantilla: 1,
            nombre: 'Metric 1',
            descripcion: 'Description 1',
            tipo: 'regular',
            eje_id: 1,
            unidad: 'units',
            objetivo: 100,
            formula: null
          }
        ],
        ejes: [
          {
            id: 1,
            descripcion: 'Eje 1',
            color: '#ff0000',
            name: 'Axis 1',
            created_at: '2024-01-01T00:00:00Z'
          }
        ]
      })
    })

    it('should return null when template association not found', async () => {
      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Not found' }
        })
      }

      ;(supabase.from as any).mockReturnValue(mockQuery)

      const result = await templateService.getFoundationTemplate(1)

      expect(result).toBeNull()
    })

    it('should return null when template not found', async () => {
      const mockTemplateAssociation = {
        id_plantilla: 1
      }

      const mockTemplateAssociationQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplateAssociation,
          error: null
        })
      }

      const mockTemplateQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Template not found' }
        })
      }

      ;(supabase.from as any)
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaFundacionBeneficiaria') {
            return mockTemplateAssociationQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'Plantilla') {
            return mockTemplateQuery
          }
          return mockSupabaseFrom
        })

      const result = await templateService.getFoundationTemplate(1)

      expect(result).toBeNull()
    })

    it('should handle database errors gracefully', async () => {
      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockRejectedValue(new Error('Database connection failed'))
      }

      ;(supabase.from as any).mockReturnValue(mockQuery)

      const result = await templateService.getFoundationTemplate(1)

      expect(result).toBeNull()
    })

    it('should cache results', async () => {
      const mockTemplateAssociation = {
        id_plantilla: 1
      }

      const mockTemplate = {
        id: 1,
        nombre: 'Test Template',
        descripcion: 'Test template description',
        created_at: '2024-01-01T00:00:00Z'
      }

      const mockTemplateAssociationQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplateAssociation,
          error: null
        })
      }

      const mockTemplateQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplate,
          error: null
        })
      }

      const mockItemsQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockResolvedValue({
          data: [],
          error: null
        })
      }

      ;(supabase.from as any)
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaFundacionBeneficiaria') {
            return mockTemplateAssociationQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'Plantilla') {
            return mockTemplateQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaItem') {
            return mockItemsQuery
          }
          return mockSupabaseFrom
        })

      // First call
      const result1 = await templateService.getFoundationTemplate(1)
      expect(result1).toEqual({
        ...mockTemplate,
        items: [],
        ejes: []
      })

      // Second call should use cache
      const result2 = await templateService.getFoundationTemplate(1)
      expect(result2).toEqual({
        ...mockTemplate,
        items: [],
        ejes: []
      })

      // Should only call database once for each table
      expect(mockTemplateAssociationQuery.single).toHaveBeenCalledTimes(1)
      expect(mockTemplateQuery.single).toHaveBeenCalledTimes(1)
      expect(mockItemsQuery.eq).toHaveBeenCalledTimes(1)
    })
  })

  describe('clearCache', () => {
    it('should clear the cache', async () => {
      const mockTemplateAssociation = {
        id_plantilla: 1
      }

      const mockTemplate = {
        id: 1,
        nombre: 'Test Template',
        descripcion: 'Test template description',
        created_at: '2024-01-01T00:00:00Z'
      }

      const mockTemplateAssociationQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplateAssociation,
          error: null
        })
      }

      const mockTemplateQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: mockTemplate,
          error: null
        })
      }

      const mockItemsQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockResolvedValue({
          data: [],
          error: null
        })
      }

      ;(supabase.from as any)
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaFundacionBeneficiaria') {
            return mockTemplateAssociationQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'Plantilla') {
            return mockTemplateQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaItem') {
            return mockItemsQuery
          }
          return mockSupabaseFrom
        })

      // First call
      await templateService.getFoundationTemplate(1)

      // Clear cache
      templateService.clearCache()

      // Reset mocks for second call
      vi.clearAllMocks()

      // Setup mocks again
      ;(supabase.from as any)
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaFundacionBeneficiaria') {
            return mockTemplateAssociationQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'Plantilla') {
            return mockTemplateQuery
          }
          return mockSupabaseFrom
        })
        .mockImplementationOnce((table: string) => {
          if (table === 'PlantillaItem') {
            return mockItemsQuery
          }
          return mockSupabaseFrom
        })

      // Second call should hit database again
      await templateService.getFoundationTemplate(1)

      expect(mockTemplateAssociationQuery.single).toHaveBeenCalledTimes(1)
      expect(mockTemplateQuery.single).toHaveBeenCalledTimes(1)
      expect(mockItemsQuery.eq).toHaveBeenCalledTimes(1)
    })
  })
})