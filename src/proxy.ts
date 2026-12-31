import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { canVisit, homeFor, roleFromClaims } from "@/lib/roles";
import { supabaseEnv } from "@/lib/supabase/env";

/**
 * Refreshes the session and sends people to the right side of the site early.
 * The real access checks are requireRole() and the database's row-level security.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { url, key } = supabaseEnv();

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const role = roleFromClaims(data?.claims);
  if (canVisit(role, request.nextUrl.pathname)) return response;

  const redirectResponse = NextResponse.redirect(new URL(homeFor(role), request.url));
  for (const cookie of response.cookies.getAll()) redirectResponse.cookies.set(cookie);
  return redirectResponse;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
};
