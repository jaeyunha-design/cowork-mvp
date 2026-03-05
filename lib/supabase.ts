// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// DB 타입 (Supabase 자동생성 대신 수동 정의)
export type Database = {
  public: {
    Tables: {
      workspaces: {
        Row: {
          id: string
          name: string
          invite_code: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          invite_code: string
          created_at?: string
        }
      }
      documents: {
        Row: {
          id: string
          workspace_id: string
          content: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          content?: string | null
          updated_at?: string
        }
        Update: {
          content?: string | null
          updated_at?: string
        }
      }
    }
  }
}
