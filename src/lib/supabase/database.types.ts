
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "adventure_entries": {
                  Row: {
                    "adventure_id": number,"completed_at": string | null,"reflection": string,"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "adventure_id": number,"completed_at"?: string | null,"reflection"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Update: {
                    "adventure_id"?: number,"completed_at"?: string | null,"reflection"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "adventure_entries_adventure_id_fkey"
      columns: ["adventure_id"]
isOneToOne: false
      referencedRelation: "adventures"
      referencedColumns: ["id"]
    }
                  ]
                },"adventure_photos": {
                  Row: {
                    "adventure_id": number,"created_at": string,"id": string,"path": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "adventure_id": number,"created_at"?: string,"id"?: string,"path": string,"user_id"?: string
                  }
                  Update: {
                    "adventure_id"?: number,"created_at"?: string,"id"?: string,"path"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "adventure_photos_adventure_id_fkey"
      columns: ["adventure_id"]
isOneToOne: false
      referencedRelation: "adventures"
      referencedColumns: ["id"]
    }
                  ]
                },"adventures": {
                  Row: {
                    "category": string,"created_at": string,"description": string,"id": number,"owner_id": string | null,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "category": string,"created_at"?: string,"description"?: string,"id"?: number,"owner_id"?: string | null,"title": string
                  }
                  Update: {
                    "category"?: string,"created_at"?: string,"description"?: string,"id"?: number,"owner_id"?: string | null,"title"?: string
                  }
                  Relationships: [
                    
                  ]
                },"memories": {
                  Row: {
                    "collection": string,"created_at": string,"happened_on": string | null,"id": string,"story": string,"title": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "collection": string,"created_at"?: string,"happened_on"?: string | null,"id"?: string,"story"?: string,"title": string,"user_id"?: string
                  }
                  Update: {
                    "collection"?: string,"created_at"?: string,"happened_on"?: string | null,"id"?: string,"story"?: string,"title"?: string,"user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"memory_photos": {
                  Row: {
                    "created_at": string,"id": string,"memory_id": string,"path": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"memory_id": string,"path": string,"user_id"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"memory_id"?: string,"path"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "memory_photos_memory_id_fkey"
      columns: ["memory_id"]
isOneToOne: false
      referencedRelation: "memories"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "display_name": string,"note": string,"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "display_name": string,"note"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Update: {
                    "display_name"?: string,"note"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"sign_in_attempts": {
                  Row: {
                    "attempted_at": string,"visitor": string
                  }
                  ComputedFields: never
                  Insert: {
                    "attempted_at"?: string,"visitor": string
                  }
                  Update: {
                    "attempted_at"?: string,"visitor"?: string
                  }
                  Relationships: [
                    
                  ]
                },"surprises": {
                  Row: {
                    "author_id": string,"created_at": string,"flowers": NonNullable<Json>,"id": string,"letter": string,"opened_at": string | null,"opens_at": string | null,"ribbon": string,"signature": string,"status": string,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "author_id"?: string,"created_at"?: string,"flowers"?: NonNullable<Json>,"id"?: string,"letter"?: string,"opened_at"?: string | null,"opens_at"?: string | null,"ribbon"?: string,"signature"?: string,"status"?: string,"title"?: string
                  }
                  Update: {
                    "author_id"?: string,"created_at"?: string,"flowers"?: NonNullable<Json>,"id"?: string,"letter"?: string,"opened_at"?: string | null,"opens_at"?: string | null,"ribbon"?: string,"signature"?: string,"status"?: string,"title"?: string
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "allow_sign_in":
{ Args: { "visitor_id": string }; Returns: boolean
                           },
"app_role":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"open_surprise":
{ Args: { "surprise_id": string }; Returns: undefined
                           },
"upcoming_surprises":
{ Args: Record<PropertyKey, never>; Returns: {
              "id": string,"opens_at": string
            }[]
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
