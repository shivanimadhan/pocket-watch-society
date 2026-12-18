import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function createClient() {
    const cookieStore = await cookies()

    const proj_url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon_key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    return createServerClient(proj_url, anon_key, {
        cookies: {
            getAll() {
                return cookieStore.getAll();
            },
            setAll(cookiesToSet) {
                try {
                    for (const { name, value, options } of cookiesToSet) {
                        cookieStore.set(name, value, options);
                    }
                }
                catch { }
            }
        }
    });
}