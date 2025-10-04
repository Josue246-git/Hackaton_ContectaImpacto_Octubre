import { supabase } from './supabase'
import {
  Database,
  TablesInsert,
  TablesUpdate,
  Tables
} from './database.types'

// Ejes
export const ejesAPI = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('Eje')
      .select('*')
      .order('id')
    return { data, error }
  },

  create: async (eje: TablesInsert<'Eje'>) => {
    const { data, error } = await supabase
      .from('Eje')
      .insert(eje)
      .select()
      .single()
    return { data, error }
  },

  update: async (id: number, eje: TablesUpdate<'Eje'>) => {
    const { data, error } = await supabase
      .from('Eje')
      .update(eje)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('Eje')
      .delete()
      .eq('id', id)
    return { error }
  }
}

// Fundaciones Beneficiarias
export const fundacionesAPI = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('FundacionBeneficiaria')
      .select('*')
      .order('nombre')
    return { data, error }
  },

  create: async (fundacion: TablesInsert<'FundacionBeneficiaria'>) => {
    const { data, error } = await supabase
      .from('FundacionBeneficiaria')
      .insert(fundacion)
      .select()
      .single()
    return { data, error }
  },

  update: async (id: number, fundacion: TablesUpdate<'FundacionBeneficiaria'>) => {
    const { data, error } = await supabase
      .from('FundacionBeneficiaria')
      .update(fundacion)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('FundacionBeneficiaria')
      .delete()
      .eq('id', id)
    return { error }
  }
}

// Plantillas
export const plantillasAPI = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('Plantilla')
      .select(`
        *,
        PlantillaItem (
          *,
          Eje (*)
        ),
        PlantillaFundacionBeneficiaria (
          *,
          FundacionBeneficiaria (*)
        )
      `)
      .order('id')
    return { data, error }
  },

  getById: async (id: number) => {
    const { data, error } = await supabase
      .from('Plantilla')
      .select(`
        *,
        PlantillaItem (
          *,
          Eje (*)
        ),
        PlantillaFundacionBeneficiaria (
          *,
          FundacionBeneficiaria (*)
        )
      `)
      .eq('id', id)
      .single()
    return { data, error }
  },

  create: async (plantilla: TablesInsert<'Plantilla'>) => {
    const { data, error } = await supabase
      .from('Plantilla')
      .insert(plantilla)
      .select()
      .single()
    return { data, error }
  },

  update: async (id: number, plantilla: TablesUpdate<'Plantilla'>) => {
    const { data, error } = await supabase
      .from('Plantilla')
      .update(plantilla)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('Plantilla')
      .delete()
      .eq('id', id)
    return { error }
  }
}

// Plantilla Items
export const plantillaItemsAPI = {
  getByPlantilla: async (plantillaId: number) => {
    const { data, error } = await supabase
      .from('PlantillaItem')
      .select(`
        *,
        Eje (*)
      `)
      .eq('id_plantilla', plantillaId)
      .order('id')
    return { data, error }
  },

  create: async (item: TablesInsert<'PlantillaItem'>) => {
    const { data, error } = await supabase
      .from('PlantillaItem')
      .insert(item)
      .select()
      .single()
    return { data, error }
  },

  update: async (id: number, item: TablesUpdate<'PlantillaItem'>) => {
    const { data, error } = await supabase
      .from('PlantillaItem')
      .update(item)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('PlantillaItem')
      .delete()
      .eq('id', id)
    return { error }
  }
}

// Reportes
export const reportesAPI = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('Reporte')
      .select(`
        *,
        FundacionBeneficiaria (*),
        ReporteItem (*)
      `)
      .order('created_at', { ascending: false })
    return { data, error }
  },

  getByFundacion: async (fundacionId: number) => {
    const { data, error } = await supabase
      .from('Reporte')
      .select(`
        *,
        FundacionBeneficiaria (*),
        ReporteItem (*)
      `)
      .eq('id_fundacion_beneficiaria', fundacionId)
      .order('created_at', { ascending: false })
    return { data, error }
  },

  create: async (reporte: TablesInsert<'Reporte'>) => {
    const { data, error } = await supabase
      .from('Reporte')
      .insert(reporte)
      .select()
      .single()
    return { data, error }
  },

  update: async (id: number, reporte: TablesUpdate<'Reporte'>) => {
    const { data, error } = await supabase
      .from('Reporte')
      .update(reporte)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('Reporte')
      .delete()
      .eq('id', id)
    return { error }
  }
}

// Reporte Items
export const reporteItemsAPI = {
  getByReporte: async (reporteId: number) => {
    const { data, error } = await supabase
      .from('ReporteItem')
      .select('*')
      .eq('reporte_id', reporteId)
      .order('id')
    return { data, error }
  },

  create: async (item: TablesInsert<'ReporteItem'>) => {
    const { data, error } = await supabase
      .from('ReporteItem')
      .insert(item)
      .select()
      .single()
    return { data, error }
  },

  update: async (id: number, item: TablesUpdate<'ReporteItem'>) => {
    const { data, error } = await supabase
      .from('ReporteItem')
      .update(item)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('ReporteItem')
      .delete()
      .eq('id', id)
    return { error }
  }
}

// Plantilla-Fundacion relaciones
export const plantillaFundacionAPI = {
  getByPlantilla: async (plantillaId: number) => {
    const { data, error } = await supabase
      .from('PlantillaFundacionBeneficiaria')
      .select(`
        *,
        FundacionBeneficiaria (*)
      `)
      .eq('id_plantilla', plantillaId)
    return { data, error }
  },

  getByFundacion: async (fundacionId: number) => {
    const { data, error } = await supabase
      .from('PlantillaFundacionBeneficiaria')
      .select(`
        *,
        Plantilla (*)
      `)
      .eq('id_fundacion_beneficiaria', fundacionId)
    return { data, error }
  },

  create: async (relacion: TablesInsert<'PlantillaFundacionBeneficiaria'>) => {
    const { data, error } = await supabase
      .from('PlantillaFundacionBeneficiaria')
      .insert(relacion)
      .select()
      .single()
    return { data, error }
  },

  delete: async (plantillaId: number, fundacionId: number) => {
    const { error } = await supabase
      .from('PlantillaFundacionBeneficiaria')
      .delete()
      .eq('id_plantilla', plantillaId)
      .eq('id_fundacion_beneficiaria', fundacionId)
    return { error }
  }
}