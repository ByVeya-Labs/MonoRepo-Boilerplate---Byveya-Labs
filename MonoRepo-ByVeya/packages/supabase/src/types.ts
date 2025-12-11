export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string | null; display_name: string | null; created_at: string }
        Insert: { id: string; email?: string | null; display_name?: string | null }
        Update: { email?: string | null; display_name?: string | null }
      }
      conversations: {
        Row: { id: string; name: string | null; is_group: boolean; created_at: string }
        Insert: { id?: string; name?: string | null; is_group?: boolean }
        Update: { name?: string | null; is_group?: boolean }
      }
      participants: {
        Row: { conversation_id: string; user_id: string; role: 'owner' | 'member' }
        Insert: { conversation_id: string; user_id: string; role?: 'owner' | 'member' }
        Update: { role?: 'owner' | 'member' }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender_id: string
          content: string
          kind: 'text'
          created_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          sender_id: string
          content: string
          kind?: 'text'
        }
        Update: { content?: string; kind?: 'text' }
      }
      message_status: {
        Row: { message_id: string; user_id: string; status: 'sent' | 'delivered' | 'read'; at: string }
        Insert: { message_id: string; user_id: string; status: 'sent' | 'delivered' | 'read'; at?: string }
        Update: { status?: 'sent' | 'delivered' | 'read'; at?: string }
      }
      read_receipts: {
        Row: { message_id: string; user_id: string; read_at: string }
        Insert: { message_id: string; user_id: string; read_at?: string }
        Update: { read_at?: string }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}
