import { NextResponse, type NextRequest } from "next/server"
import { createServerClient } from "@supabase/ssr"


export async function proxy(request: NextRequest) {
    let response = NextResponse.next({ request });

    const proj_url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon_key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    const supabase = createServerClient(proj_url, anon_key, {
        cookies: {
            getAll() {
                return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
                for (const { name, value } of cookiesToSet) {
                        request.cookies.set(name, value);
                }
                response = NextResponse.next({ request });
                for (const { name, value, options } of cookiesToSet) {
                        response.cookies.set(name, value, options);
                }
            }
        }
    });

    const { data } = await supabase.auth.getClaims();

    const path = request.nextUrl.pathname;
    if (!data?.claims && path !== "/" && !path.startsWith("/auth") && !path.startsWith("/login")) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"], }