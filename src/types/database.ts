export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          role: string;
          created_at: string | null;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          role?: string;
          created_at?: string | null;
        };
        Update: {
          email?: string;
          full_name?: string | null;
          role?: string;
        };
      };
      roles: {
        Row: {
          id: number;
          name: string;
          description: string | null;
          permissions: string[];
        };
        Insert: {
          name: string;
          description?: string | null;
          permissions: string[];
        };
        Update: {
          name?: string;
          description?: string | null;
          permissions?: string[];
        };
      };
      beneficiaries: {
        Row: {
          id: string;
          full_name: string;
          gender: string;
          date_of_birth: string;
          disability_type: string;
          phone_number: string;
          guardian_name: string;
          region: string;
          address: string;
          medical_notes: string | null;
          wheelchair_status: string;
          registration_date: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          full_name: string;
          gender: string;
          date_of_birth: string;
          disability_type: string;
          phone_number: string;
          guardian_name: string;
          region: string;
          address: string;
          medical_notes?: string | null;
          wheelchair_status: string;
          registration_date?: string;
          updated_at?: string | null;
        };
        Update: {
          full_name?: string;
          gender?: string;
          date_of_birth?: string;
          disability_type?: string;
          phone_number?: string;
          guardian_name?: string;
          region?: string;
          address?: string;
          medical_notes?: string | null;
          wheelchair_status?: string;
          registration_date?: string;
          updated_at?: string | null;
        };
      };
      beneficiary_documents: {
        Row: {
          id: string;
          beneficiary_id: string;
          file_name: string;
          file_url: string;
          uploaded_at: string;
        };
        Insert: {
          id?: string;
          beneficiary_id: string;
          file_name: string;
          file_url: string;
          uploaded_at?: string;
        };
        Update: {
          beneficiary_id?: string;
          file_name?: string;
          file_url?: string;
          uploaded_at?: string;
        };
      };
      inventory_items: {
        Row: {
          id: string;
          name: string;
          category: string;
          quantity: number;
          warehouse_location: string;
          status: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          category: string;
          quantity: number;
          warehouse_location: string;
          status: string;
          updated_at?: string | null;
        };
        Update: {
          name?: string;
          category?: string;
          quantity?: number;
          warehouse_location?: string;
          status?: string;
          updated_at?: string | null;
        };
      };
      inventory_logs: {
        Row: {
          id: string;
          item_id: string;
          action: string;
          amount: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          item_id: string;
          action: string;
          amount: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          item_id?: string;
          action?: string;
          amount?: number;
          notes?: string | null;
          created_at?: string;
        };
      };
      chat_rooms: {
        Row: {
          id: string;
          name: string;
          is_group: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          is_group?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          is_group?: boolean;
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          room_id: string;
          sender_id: string;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          room_id: string;
          sender_id: string;
          content: string;
          created_at?: string;
        };
        Update: {
          room_id?: string;
          sender_id?: string;
          content?: string;
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          title: string;
          message: string;
          category: string;
          read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          message: string;
          category: string;
          read?: boolean;
          created_at?: string;
        };
        Update: {
          title?: string;
          message?: string;
          category?: string;
          read?: boolean;
          created_at?: string;
        };
      };
      appointments: {
        Row: {
          id: string;
          beneficiary_id: string;
          scheduled_at: string;
          location: string;
          status: string;
        };
        Insert: {
          id?: string;
          beneficiary_id: string;
          scheduled_at: string;
          location: string;
          status: string;
        };
        Update: {
          beneficiary_id?: string;
          scheduled_at?: string;
          location?: string;
          status?: string;
        };
      };
      donations: {
        Row: {
          id: string;
          donor_name: string;
          amount: number;
          category: string;
          received_at: string;
        };
        Insert: {
          id?: string;
          donor_name: string;
          amount: number;
          category: string;
          received_at: string;
        };
        Update: {
          donor_name?: string;
          amount?: number;
          category?: string;
          received_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          user_id: string;
          action: string;
          resource: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          action: string;
          resource: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          action?: string;
          resource?: string;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}
