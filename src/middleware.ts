import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
    // Skip middleware if Supabase is not configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    // If no Supabase configured, allow all requests (development mode)
    if (!supabaseUrl || !supabaseKey) {
        // For admin routes without auth, redirect to login notice
        if (request.nextUrl.pathname.startsWith('/admin')) {
            // In development without Supabase, allow access but show warning
            // Later this will properly check authentication
            return NextResponse.next()
        }
        return NextResponse.next()
    }

    // If Supabase is configured, use the full middleware
    const { updateSession } = await import('@/lib/supabase/middleware')
    return await updateSession(request)
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
