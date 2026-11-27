import { NextResponse, type NextRequest } from "next/server"
import { CURSOS_ACTIVOS } from "@/lib/features"
import { updateSession } from "@/lib/supabase/middleware"

export async function middleware(request: NextRequest) {
  // Cursos suspendidos: redirección temporal (307) al inicio, para poder reactivarlos sin perder posicionamiento
  if (!CURSOS_ACTIVOS && request.nextUrl.pathname.startsWith("/cursos")) {
    return NextResponse.redirect(new URL("/", request.url), 307)
  }
  return updateSession(request)
}

export const config = {
  /*
   * Solo el panel admin necesita la sesión de Supabase. Antes corría en todo el sitio: cada visita
   * esperaba una consulta a Supabase Auth y las páginas públicas no se podían servir desde caché.
   */
  matcher: ["/admin/:path*", "/cursos", "/cursos/:path*"],
}
