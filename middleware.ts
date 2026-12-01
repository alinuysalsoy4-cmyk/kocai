import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = request.nextUrl;

  // Public paths — no auth needed
  const publicPaths = ['/auth/login', '/auth/register', '/auth/forgot-password', '/'];
  if (publicPaths.some((p) => pathname.startsWith(p))) {
    // If logged in and trying to access auth pages, redirect to dashboard
    if (token && pathname.startsWith('/auth')) {
      return NextResponse.redirect(new URL(getDashboardPath(token.role as string), request.url));
    }
    return NextResponse.next();
  }

  // Protected: must be logged in
  if (!token) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = token.role as string;

  // Role-based route protection
  if (pathname.startsWith('/dashboard/teacher') && role !== 'TEACHER' && role !== 'ADMIN') {
    return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
  }

  if (pathname.startsWith('/dashboard/admin') && role !== 'ADMIN') {
    return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
  }

  if (pathname.startsWith('/dashboard/student') && role !== 'STUDENT') {
    return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
  }

  // Generic /dashboard redirect
  if (pathname === '/dashboard') {
    return NextResponse.redirect(new URL(getDashboardPath(role), request.url));
  }

  return NextResponse.next();
}

function getDashboardPath(role: string): string {
  switch (role) {
    case 'TEACHER':
      return '/dashboard/teacher';
    case 'ADMIN':
      return '/dashboard/admin';
    default:
      return '/dashboard/student';
  }
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
