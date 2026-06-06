import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { normalizeRole } from "@/lib/rbac";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anon) return res;

  const supabase = createServerClient(url, anon, {
    cookies: {
      getAll() {
        return req.cookies.getAll().map(({ name, value }) => ({ name, value }));
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          res.cookies.set(name, value, options);
        });
      }
    }
  });

  const pathname = req.nextUrl.pathname;
  const protectedPaths = ["/admin", "/passport"];
  const authPaths = ["/auth"];

  if (authPaths.some((path) => pathname.startsWith(path))) {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return res;
  }

  if (protectedPaths.some((path) => pathname.startsWith(path))) {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      const login = new URL("/auth", req.url);
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login);
    }

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
    const role = normalizeRole(profile?.role);
    if (pathname.startsWith("/admin") && !["og", "moderator", "head"].includes(role)) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    if (pathname.startsWith("/passport") && role === "guest") {
      return NextResponse.redirect(new URL("/auth", req.url));
    }
  }

  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/passport/:path*", "/auth/:path*"]
};
