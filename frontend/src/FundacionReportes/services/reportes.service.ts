import { supabase } from '@/lib/supabase'

export interface ReporteData {
  id: number
  created_at: string
  id_fundacion_beneficiaria: number
  mes_informe: number
  anio_informe: number
}

export interface ReporteItemData {
  id: number
  created_at: string
  reporte_id: number
  indicador: string
  valor: string
  tipo: string
  eje: string | null
}

export const createOrUpdateReport = async (
  foundationId: number,
  year: number,
  month: number,
  monthData: Record<string, string>
): Promise<ReporteData | null> => {
  try {
    // Check if report already exists
    const { data: existingReport, error: checkError } = await supabase
      .from('Reporte')
      .select('*')
      .eq('id_fundacion_beneficiaria', foundationId)
      .eq('anio_informe', year)
      .eq('mes_informe', month)
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      console.error('Error checking existing report:', checkError)
      return null
    }

    let reporte: ReporteData

    if (existingReport) {
      // Update existing report
      reporte = existingReport
    } else {
      // Create new report
      const { data: newReport, error: createError } = await supabase
        .from('Reporte')
        .insert({
          id_fundacion_beneficiaria: foundationId,
          anio_informe: year,
          mes_informe: month
        })
        .select()
        .single()

      if (createError) {
        console.error('Error creating report:', createError)
        return null
      }

      reporte = newReport
    }

    // Upsert report items using the unique constraint (reporte_id, indicador)
    const reporteItems = Object.entries(monthData).map(([key, value]) => ({
      reporte_id: reporte.id,
      indicador: key,
      valor: value || '0',
      tipo: 'number',
      eje: ''
    }))

    console.log('📝 Attempting to upsert report items:', {
      reporteId: reporte.id,
      itemsCount: reporteItems.length,
      items: reporteItems
    })

    const { data: upsertData, error: upsertError } = await supabase
      .from('ReporteItem')
      .upsert(reporteItems, {
        onConflict: 'reporte_id,indicador',
        ignoreDuplicates: false
      })
      .select()

    if (upsertError) {
      console.error('❌ Error upserting report items:', upsertError)
      return null
    }

    console.log('✅ Successfully upserted report items:', upsertData)

    return reporte
  } catch (error) {
    console.error('Error in createOrUpdateReport:', error)
    return null
  }
}

export const getReporteByMonthYear = async (
  foundationId: number,
  year: number,
  month: number
): Promise<ReporteData | null> => {
  try {
    const { data: reporte, error } = await supabase
      .from('Reporte')
      .select('*')
      .eq('id_fundacion_beneficiaria', foundationId)
      .eq('anio_informe', year)
      .eq('mes_informe', month)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // No report found
        return null
      }
      console.error('Error fetching report:', error)
      return null
    }

    return reporte
  } catch (error) {
    console.error('Error in getReporteByMonthYear:', error)
    return null
  }
}

export const getReporteItems = async (reporteId: number): Promise<ReporteItemData[]> => {
  try {
    const { data: items, error } = await supabase
      .from('ReporteItem')
      .select('*')
      .eq('reporte_id', reporteId)

    if (error) {
      console.error('Error fetching report items:', error)
      return []
    }

    return items || []
  } catch (error) {
    console.error('Error in getReporteItems:', error)
    return []
  }
}

export const getMonthlyReports = async (
  foundationId: number,
  year: number
): Promise<ReporteData[]> => {
  try {
    const { data: reports, error } = await supabase
      .from('Reporte')
      .select('*')
      .eq('id_fundacion_beneficiaria', foundationId)
      .eq('anio_informe', year)
      .order('mes_informe', { ascending: true })

    if (error) {
      console.error('Error fetching monthly reports:', error)
      return []
    }

    return reports || []
  } catch (error) {
    console.error('Error in getMonthlyReports:', error)
    return []
  }
}