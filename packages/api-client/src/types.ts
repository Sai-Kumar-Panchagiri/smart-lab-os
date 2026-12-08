/**
 * Placeholder Database type until the PostgreSQL schema is approved and generated
 * via `supabase gen types typescript`.
 */
export interface Database {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
