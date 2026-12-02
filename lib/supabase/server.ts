import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Membuat instance Supabase client untuk Server Components, Server Actions, dan Route Handlers.
 */
export async function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable."
    );
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Pemanggilan dari Server Component tidak dapat menulis cookie secara langsung.
          // Hal ini aman diabaikan jika middleware/proxy sudah menangani refresh sesi.
        }
      },
    },
  });
}
