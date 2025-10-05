import { describe, it, expect, beforeEach, vi } from 'vitest'
import { DataService } from '../../FundacionReportes/services/data.service'
import { FoundationDataService } from '../../FundacionReportes/services/fundacionData.service'
import { TemplateService } from '../../FundacionReportes/services/template.service'

// Mock the services
vi.mock('../../FundacionReportes/services/fundacionData.service', () => ({
  FoundationDataService: {
    getInstance: vi.fn(() => ({
      getFoundationData: vi.fn(),
      clearCache: vi.fn()
    }))
  }
}))

vi.mock('../../FundacionReportes/services/template.service', () => ({
  TemplateService: {
    getInstance: vi.fn(() => ({
      getFoundationTemplate: vi.fn(),
      clearCache: vi.fn()
    }))
  }
}))

describe('DataService', () => {
  let dataService: DataService
  let mockFoundationService: any
  let mockTemplateService: any

  beforeEach(() => {
    vi.clearAllMocks()

    mockFoundationService = {
      getFoundationData: vi.fn(),
      clearCache: vi.fn()
    }

    mockTemplateService = {
      getFoundationTemplate: vi.fn(),
      clearCache: vi.fn()
    }

    ;(FoundationDataService.getInstance as any).mockReturnValue(mockFoundationService)
    ;(TemplateService.getInstance as any).mockReturnValue(mockTemplateService)

    dataService = new DataService()
  })

  describe('getFoundationData', () => {
    it('should call foundation service getFoundationData', async () => {
      const mockFoundationData = {
        id: 1,
        nombre: 'Test Foundation',
        nombre_corto: 'TF',
        descripcion: 'Test description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockFoundationService.getFoundationData.mockResolvedValue(mockFoundationData)

      const result = await dataService.getFoundationData(1)

      expect(result).toEqual(mockFoundationData)
      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(1)
    })

    it('should pass through foundation id parameter', async () => {
      const mockFoundationData = {
        id: 2,
        nombre: 'Another Foundation',
        nombre_corto: 'AF',
        descripcion: 'Another description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockFoundationService.getFoundationData.mockResolvedValue(mockFoundationData)

      const result = await dataService.getFoundationData(2)

      expect(result).toEqual(mockFoundationData)
      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(2)
    })

    it('should handle default foundation id', async () => {
      const mockFoundationData = {
        id: 1,
        nombre: 'Default Foundation',
        nombre_corto: 'DF',
        descripcion: 'Default description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockFoundationService.getFoundationData.mockResolvedValue(mockFoundationData)

      const result = await dataService.getFoundationData()

      expect(result).toEqual(mockFoundationData)
      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(1)
    })
  })

  describe('getFoundationTemplate', () => {
    it('should call template service getFoundationTemplate', async () => {
      const mockTemplateData = {
        id: 1,
        nombre: 'Test Template',
        descripcion: 'Test template description',
        items: [],
        ejes: [],
        created_at: '2024-01-01T00:00:00Z'
      }

      mockTemplateService.getFoundationTemplate.mockResolvedValue(mockTemplateData)

      const result = await dataService.getFoundationTemplate(1)

      expect(result).toEqual(mockTemplateData)
      expect(mockTemplateService.getFoundationTemplate).toHaveBeenCalledWith(1)
    })

    it('should handle default foundation id', async () => {
      const mockTemplateData = {
        id: 1,
        nombre: 'Default Template',
        descripcion: 'Default template description',
        items: [],
        ejes: [],
        created_at: '2024-01-01T00:00:00Z'
      }

      mockTemplateService.getFoundationTemplate.mockResolvedValue(mockTemplateData)

      const result = await dataService.getFoundationTemplate()

      expect(result).toEqual(mockTemplateData)
      expect(mockTemplateService.getFoundationTemplate).toHaveBeenCalledWith(1)
    })
  })

  describe('getCompleteFoundationData', () => {
    it('should call both services in parallel', async () => {
      const mockFoundationData = {
        id: 1,
        nombre: 'Test Foundation',
        nombre_corto: 'TF',
        descripcion: 'Test description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      const mockTemplateData = {
        id: 1,
        nombre: 'Test Template',
        descripcion: 'Test template description',
        items: [],
        ejes: [],
        created_at: '2024-01-01T00:00:00Z'
      }

      mockFoundationService.getFoundationData.mockResolvedValue(mockFoundationData)
      mockTemplateService.getFoundationTemplate.mockResolvedValue(mockTemplateData)

      const result = await dataService.getCompleteFoundationData(1)

      expect(result).toEqual({
        foundation: mockFoundationData,
        template: mockTemplateData
      })

      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(1)
      expect(mockTemplateService.getFoundationTemplate).toHaveBeenCalledWith(1)
    })

    it('should handle errors from individual services', async () => {
      const mockFoundationData = {
        id: 1,
        nombre: 'Test Foundation',
        nombre_corto: 'TF',
        descripcion: 'Test description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      mockFoundationService.getFoundationData.mockResolvedValue(mockFoundationData)
      mockTemplateService.getFoundationTemplate.mockResolvedValue(null)

      const result = await dataService.getCompleteFoundationData(1)

      expect(result).toEqual({
        foundation: mockFoundationData,
        template: null
      })

      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(1)
      expect(mockTemplateService.getFoundationTemplate).toHaveBeenCalledWith(1)
    })

    it('should handle both services returning null', async () => {
      mockFoundationService.getFoundationData.mockResolvedValue(null)
      mockTemplateService.getFoundationTemplate.mockResolvedValue(null)

      const result = await dataService.getCompleteFoundationData(1)

      expect(result).toEqual({
        foundation: null,
        template: null
      })

      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(1)
      expect(mockTemplateService.getFoundationTemplate).toHaveBeenCalledWith(1)
    })

    it('should handle default foundation id', async () => {
      const mockFoundationData = {
        id: 1,
        nombre: 'Default Foundation',
        nombre_corto: 'DF',
        descripcion: 'Default description',
        foto: null,
        created_at: '2024-01-01T00:00:00Z'
      }

      const mockTemplateData = {
        id: 1,
        nombre: 'Default Template',
        descripcion: 'Default template description',
        items: [],
        ejes: [],
        created_at: '2024-01-01T00:00:00Z'
      }

      mockFoundationService.getFoundationData.mockResolvedValue(mockFoundationData)
      mockTemplateService.getFoundationTemplate.mockResolvedValue(mockTemplateData)

      const result = await dataService.getCompleteFoundationData()

      expect(result).toEqual({
        foundation: mockFoundationData,
        template: mockTemplateData
      })

      expect(mockFoundationService.getFoundationData).toHaveBeenCalledWith(1)
      expect(mockTemplateService.getFoundationTemplate).toHaveBeenCalledWith(1)
    })
  })

  describe('clearCache', () => {
    it('should call clearCache on both services', () => {
      dataService.clearCache()

      expect(mockFoundationService.clearCache).toHaveBeenCalled()
      expect(mockTemplateService.clearCache).toHaveBeenCalled()
    })
  })
})