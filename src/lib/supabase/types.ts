export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type EventType = "exhibition" | "competition" | "training" | "workshop" | "seminar" | "meeting" | "other";
export type EventStatus = "draft" | "published" | "cancelled" | "completed";

export interface DogEvent {
  id: string;
  title: string;
  slug: string;
  type: EventType;
  description: string;
  longDescription?: string;
  startDate: string;
  endDate?: string;
  location: string;
  city?: string;
  address?: string;
  organizer?: string;
  websiteUrl?: string;
  imageUrl?: string;
  status: EventStatus;
}

export type DogHealthRow = {
  id: string;
  dog_id: string;
  test_name: string;
  result: string;
  tested_at: string | null;
  document_url: string | null;
  created_at: string;
};

export type DogTitleRow = {
  id: string;
  dog_id: string;
  title: string;
  event: string | null;
  awarded_at: string | null;
  created_at: string;
};

export type DogPhotoRow = {
  id: string;
  dog_id: string;
  url: string;
  sort_order: number;
  created_at: string;
};

export interface Database {
  public: {
    Tables: {
      favorites: {
        Row: {
          id: string;
          user_id: string;
          target_id: string;
          target_type: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          target_id: string;
          target_type?: string;
        };
        Update: Partial<Database["public"]["Tables"]["favorites"]["Insert"]>;
        Relationships: [];
      };
      events: {
        Row: {
          id: string;
          title: string;
          slug: string;
          type: EventType;
          description: string;
          long_description: string | null;
          start_date: string;
          end_date: string | null;
          location: string;
          city: string | null;
          address: string | null;
          organizer: string | null;
          website_url: string | null;
          image_url: string | null;
          status: EventStatus;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          title: string;
          slug: string;
          type: EventType;
          description: string;
          long_description?: string | null;
          start_date: string;
          end_date?: string | null;
          location: string;
          city?: string | null;
          address?: string | null;
          organizer?: string | null;
          website_url?: string | null;
          image_url?: string | null;
          status?: EventStatus;
          created_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Insert"]>;
        Relationships: [];
      };
      dogs: {
        Row: {
          id: string;
          owner_id: string;
          breeder_id: string | null;
          name: string;
          kennel_name: string | null;
          breed: string;
          sex: "male" | "female";
          birth_date: string | null;
          country: string | null;
          city: string | null;
          pedigree_number: string | null;
          kennel_organization: string | null;
          color: string | null;
          fci_group: string | null;
          breeding_status: string;
          created_at: string;
        };
        Insert: {
          owner_id: string;
          breeder_id?: string | null;
          name: string;
          kennel_name?: string | null;
          breed: string;
          sex: "male" | "female";
          birth_date?: string | null;
          country?: string | null;
          city?: string | null;
          pedigree_number?: string | null;
          kennel_organization?: string | null;
          color?: string | null;
          fci_group?: string | null;
          breeding_status?: string;
        };
        Update: Partial<Database["public"]["Tables"]["dogs"]["Insert"]>;
        Relationships: [];
      };
      ai_matches: {
        Row: {
          id: string;
          male_dog_id: string;
          female_dog_id: string;
          score: number;
          risk_level: string;
          rationale: string | null;
          created_at: string;
        };
        Insert: {
          male_dog_id: string;
          female_dog_id: string;
          score: number;
          risk_level: string;
          rationale?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["ai_matches"]["Insert"]>;
        Relationships: [];
      };
      mating_requests: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string;
          male_dog_id: string | null;
          female_dog_id: string | null;
          status: string;
          message: string | null;
          created_at: string;
        };
        Insert: {
          sender_id: string;
          receiver_id: string;
          male_dog_id?: string | null;
          female_dog_id?: string | null;
          status?: string;
          message?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["mating_requests"]["Insert"]>;
        Relationships: [];
      };
      listings: {
        Row: {
          id: string;
          owner_id: string;
          dog_id: string | null;
          type: string;
          title: string;
          description: string | null;
          price_cents: number | null;
          currency: string;
          status: string;
          created_at: string;
        };
        Insert: {
          owner_id: string;
          dog_id?: string | null;
          type: string;
          title: string;
          description?: string | null;
          price_cents?: number | null;
          currency?: string;
          status?: string;
        };
        Update: Partial<Database["public"]["Tables"]["listings"]["Insert"]>;
        Relationships: [];
      };
      breeder_profiles: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          country: string;
          city: string;
          verified: boolean;
          created_at: string;
        };
        Insert: {
          user_id: string;
          name: string;
          description?: string | null;
          country?: string;
          city: string;
          verified?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["breeder_profiles"]["Insert"]>;
        Relationships: [];
      };
      dog_health: {
        Row: {
          id: string;
          dog_id: string;
          test_name: string;
          result: string;
          tested_at: string | null;
          document_url: string | null;
          created_at: string;
        };
        Insert: {
          dog_id: string;
          test_name: string;
          result: string;
          tested_at?: string | null;
          document_url?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["dog_health"]["Insert"]>;
        Relationships: [];
      };
      dog_titles: {
        Row: {
          id: string;
          dog_id: string;
          title: string;
          event: string | null;
          awarded_at: string | null;
          created_at: string;
        };
        Insert: {
          dog_id: string;
          title: string;
          event?: string | null;
          awarded_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["dog_titles"]["Insert"]>;
        Relationships: [];
      };
      dog_photos: {
        Row: {
          id: string;
          dog_id: string;
          url: string;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          dog_id: string;
          url: string;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["dog_photos"]["Insert"]>;
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          reviewer_id: string;
          target_id: string;
          target_type: string;
          rating: number;
          comment: string | null;
          created_at: string;
        };
        Insert: {
          reviewer_id: string;
          target_id: string;
          target_type: string;
          rating: number;
          comment?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Insert"]>;
        Relationships: [];
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          body: string | null;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          user_id: string;
          type: string;
          title: string;
          body?: string | null;
          is_read?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["notifications"]["Insert"]>;
        Relationships: [];
      };
      user_notification_settings: {
        Row: {
          id: string;
          user_id: string;
          new_messages: boolean;
          mating_requests: boolean;
          ai_matching_results: boolean;
          document_verification: boolean;
          premium_changes: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          new_messages?: boolean;
          mating_requests?: boolean;
          ai_matching_results?: boolean;
          document_verification?: boolean;
          premium_changes?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["user_notification_settings"]["Insert"]>;
        Relationships: [];
      };
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          avatar: string | null;
          role: string;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name: string;
          avatar?: string | null;
          role?: string;
        };
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
  };
}
