import { FundacionBeneficiaria } from '@/lib/database.types'

export const filterFundaciones = (
  fundaciones: FundacionBeneficiaria[],
  searchTerm: string
): FundacionBeneficiaria[] => {
  if (!searchTerm.trim()) return fundaciones

  const lowerSearchTerm = searchTerm.toLowerCase()

  return fundaciones.filter(fundacion =>
    fundacion.nombre.toLowerCase().includes(lowerSearchTerm) ||
    (fundacion.nombre_corto && fundacion.nombre_corto.toLowerCase().includes(lowerSearchTerm))
  )
}
