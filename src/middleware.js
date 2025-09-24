import { NextResponse } from 'next/server';
// import createMiddleware from 'next-intl/middleware';
// import { routing } from './i18n/routing';

// const intlMiddleware = createMiddleware(routing);

export default function middleware(request) {
  const pathname = request.nextUrl.pathname;

  
}


export const config = {
  matcher: [
    '/((?!_next|favicon.ico|api|trpc|.*\\..*).*)', // Match everything except these
  ]
};
