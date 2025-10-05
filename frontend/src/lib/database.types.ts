export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      Eje: {
        Row: {
          color: string | null
          created_at: string
          descripcion: string
          id: number
        }
        Insert: {
          color?: string | null
          created_at?: string
          descripcion: string
          id?: number
        }
        Update: {
          color?: string | null
          created_at?: string
          descripcion?: string
          id?: number
        }
        Relationships: []
      }
      FundacionBeneficiaria: {
        Row: {
          created_at: string
          descripcion: string | null
          foto: string | null
          id: number
          nombre: string
          nombre_corto: string | null
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          foto?: string | null
          id?: number
          nombre: string
          nombre_corto?: string | null
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          foto?: string | null
          id?: number
          nombre?: string
          nombre_corto?: string | null
        }
        Relationships: []
      }
      Plantilla: {
        Row: {
          created_at: string
          descripcion: string | null
          id: number
          nombre: string
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          id?: number
          nombre: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          id?: number
          nombre?: string
        }
        Relationships: []
      }
      PlantillaFundacionBeneficiaria: {
        Row: {
          created_at: string
          facebook: string | null
          id_fundacion_beneficiaria: number
          id_plantilla: number
          instagram: string | null
          website: string | null
        }
        Insert: {
          created_at?: string
          facebook?: string | null
          id_fundacion_beneficiaria: number
          id_plantilla: number
          instagram?: string | null
          website?: string | null
        }
        Update: {
          created_at?: string
          facebook?: string | null
          id_fundacion_beneficiaria?: number
          id_plantilla?: number
          instagram?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "PlantillaFundacionBeneficiaria_id_fundacion_beneficiaria_fkey"
            columns: ["id_fundacion_beneficiaria"]
            isOneToOne: false
            referencedRelation: "FundacionBeneficiaria"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "PlantillaFundacionBeneficiaria_id_plantilla_fkey"
            columns: ["id_plantilla"]
            isOneToOne: false
            referencedRelation: "Plantilla"
            referencedColumns: ["id"]
          },
        ]
      }
      PlantillaItem: {
        Row: {
          created_at: string
          descripcion: string | null
          eje_id: number | null
          formula: string | null
          id: number
          id_plantilla: number
          nombre: string
          objetivo: number | null
          tipo: string
          unidad: string | null
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          eje_id?: number | null
          formula?: string | null
          id?: number
          id_plantilla: number
          nombre: string
          objetivo?: number | null
          tipo: string
          unidad?: string | null
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          eje_id?: number | null
          formula?: string | null
          id?: number
          id_plantilla?: number
          nombre?: string
          objetivo?: number | null
          tipo?: string
          unidad?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Plantilla_Item_eje_id_fkey"
            columns: ["eje_id"]
            isOneToOne: false
            referencedRelation: "Eje"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "Plantilla_Item_id_plantilla_fkey"
            columns: ["id_plantilla"]
            isOneToOne: false
            referencedRelation: "Plantilla"
            referencedColumns: ["id"]
          },
        ]
      }
      Reporte: {
        Row: {
          anio_informe: number
          created_at: string
          id: number
          id_fundacion_beneficiaria: number
          mes_informe: number
        }
        Insert: {
          anio_informe: number
          created_at?: string
          id?: number
          id_fundacion_beneficiaria: number
          mes_informe: number
        }
        Update: {
          anio_informe?: number
          created_at?: string
          id?: number
          id_fundacion_beneficiaria?: number
          mes_informe?: number
        }
        Relationships: [
          {
            foreignKeyName: "Reporte_id_fundacion_beneficiaria_fkey"
            columns: ["id_fundacion_beneficiaria"]
            isOneToOne: false
            referencedRelation: "FundacionBeneficiaria"
            referencedColumns: ["id"]
          },
        ]
      }
      ReporteItem: {
        Row: {
          created_at: string
          eje: string | null
          id: number
          indicador: string
          reporte_id: number
          tipo: string
          valor: string
        }
        Insert: {
          created_at?: string
          eje?: string | null
          id?: number
          indicador: string
          reporte_id: number
          tipo: string
          valor: string
        }
        Update: {
          created_at?: string
          eje?: string | null
          id?: number
          indicador?: string
          reporte_id?: number
          tipo?: string
          valor?: string
        }
        Relationships: [
          {
            foreignKeyName: "ReporteItem_reporte_id_fkey"
            columns: ["reporte_id"]
            isOneToOne: false
            referencedRelation: "Reporte"
            referencedColumns: ["id"]
          },
        ]
      }
      ReporteItem_duplicate: {
        Row: {
          created_at: string
          eje: string | null
          id: number
          indicador: string
          reporte_id: number
          tipo: string
          valor: string
        }
        Insert: {
          created_at?: string
          eje?: string | null
          id?: number
          indicador: string
          reporte_id: number
          tipo: string
          valor: string
        }
        Update: {
          created_at?: string
          eje?: string | null
          id?: number
          indicador?: string
          reporte_id?: number
          tipo?: string
          valor?: string
        }
        Relationships: [
          {
            foreignKeyName: "ReporteItem_duplicate_reporte_id_fkey"
            columns: ["reporte_id"]
            isOneToOne: false
            referencedRelation: "Reporte"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
