import { fundacionesAPI } from '@/lib/api'
import { FundacionBeneficiaria } from '@/lib/database.types'

interface CreateFundacionData {
  nombre: string
  nombre_corto: string | null
}

interface UpdateFundacionData {
  nombre: string
  nombre_corto: string | null
}

export const fundacionesService = {
  async getAll(): Promise<FundacionBeneficiaria[]> {
    const { data, error } = await fundacionesAPI.getAll()
    if (error) throw error
    return data || []
  },

  async create(fundacionData: CreateFundacionData): Promise<void> {
    const { error } = await fundacionesAPI.create(fundacionData)
    if (error) throw error
  },

  async update(id: number, fundacionData: UpdateFundacionData): Promise<void> {
    const { error } = await fundacionesAPI.update(id, fundacionData)
    if (error) throw error
  },

  async delete(id: number): Promise<void> {
    const { error } = await fundacionesAPI.delete(id)
    if (error) throw error
  }
}
