import { apiClient } from '../client'
import type { Mail } from '../types/api.types'

export const mailApi = {
  sendMail: async (data: Mail) => {
    const response = await apiClient.post('/mail/send', data)
    return response.data
  }
}