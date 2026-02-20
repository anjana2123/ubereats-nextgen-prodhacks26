import { createBrowserClient } from '@supabase/ssr';

// This is the client you import everywhere in your app
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// Singleton for convenience in client components
export const supabase = createClient();