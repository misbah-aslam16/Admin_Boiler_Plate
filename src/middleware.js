import { NextResponse } from 'next/server';

export default function middleware(request) {
  const pathname = request.nextUrl.pathname;

  // Check if user is trying to access dashboard routes
  const isDashboardRoute = pathname.includes('/dashboard');
  
  // Check authentication status from cookies or headers
  // In a real app, you'd validate JWT tokens here
  const isAuthenticated = request.cookies.get('isAuthenticated')?.value === 'true' ||
                          request.headers.get('authorization');

  // Redirect to login if accessing dashboard without authentication
  if (isDashboardRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirect authenticated users away from login page
  if (pathname === '/') {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|favicon.ico|api|trpc|.*\\..*).*)', // Match everything except these
  ]
};
