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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      artist_spotlight: {
        Row: {
          album: string | null
          artist: string | null
          artist_slug: string | null
          audio_url: string | null
          featured_week: string | null
          id: string
          image_url: string | null
          sort_order: number
          status: string | null
          title: string | null
          updated_at: string | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          album?: string | null
          artist?: string | null
          artist_slug?: string | null
          audio_url?: string | null
          featured_week?: string | null
          id?: string
          image_url?: string | null
          sort_order?: number
          status?: string | null
          title?: string | null
          updated_at?: string | null
          year?: string | null
        }
        Update: {
          album?: string | null
          artist?: string | null
          artist_slug?: string | null
          audio_url?: string | null
          featured_week?: string | null
          id?: string
          image_url?: string | null
          sort_order?: number
          status?: string | null
          title?: string | null
          updated_at?: string | null
          year?: string | null
        }
        Relationships: []
      }
      commercials: {
        Row: {
          audio_url: string | null
          created_at: string
          id: string
          sort_order: number
          status: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          created_at?: string
          id?: string
          sort_order?: number
          status?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          audio_url?: string | null
          created_at?: string
          id?: string
          sort_order?: number
          status?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      day_audio: {
        Row: {
          album_art_url: string | null
          album_name: string | null
          artist_name: string | null
          audio_url: string
          created_at: string
          day_slug: string
          file_name: string | null
          id: string
          media_type: string
          song_title: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          album_art_url?: string | null
          album_name?: string | null
          artist_name?: string | null
          audio_url: string
          created_at?: string
          day_slug: string
          file_name?: string | null
          id?: string
          media_type?: string
          song_title?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          album_art_url?: string | null
          album_name?: string | null
          artist_name?: string | null
          audio_url?: string
          created_at?: string
          day_slug?: string
          file_name?: string | null
          id?: string
          media_type?: string
          song_title?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      new_artists: {
        Row: {
          artist_name: string
          audio_url: string | null
          created_at: string
          genres: string
          id: string
          image_size: number
          image_url: string | null
          image_zoom: number
          is_active: boolean
          location: string
          slug: string
          track_subtitle: string
          track_title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          artist_name?: string
          audio_url?: string | null
          created_at?: string
          genres?: string
          id?: string
          image_size?: number
          image_url?: string | null
          image_zoom?: number
          is_active?: boolean
          location?: string
          slug?: string
          track_subtitle?: string
          track_title?: string
          updated_at?: string
        }
        Update: {
          artist_name?: string
          audio_url?: string | null
          created_at?: string
          genres?: string
          id?: string
          image_size?: number
          image_url?: string | null
          image_zoom?: number
          is_active?: boolean
          location?: string
          slug?: string
          track_subtitle?: string
          track_title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sign_in_attempts: {
        Row: {
          attempts: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempts: number
          key: string
          window_start?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      return_sign_in_attempt: { Args: { _key: string }; Returns: undefined }
      take_sign_in_attempt: {
        Args: { _key: string; _limit: number; _window: string }
        Returns: boolean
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

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
