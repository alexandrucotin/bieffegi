import { NextResponse, type NextRequest } from 'next/server';

/** Without a database the panel and its API do not exist: their addresses answer 404. */
export function proxy(request: NextRequest) {
  if (process.env.DATABASE_URL) return NextResponse.next();
  return NextResponse.rewrite(new URL('/pannello-non-attivo', request.url));
}

export const config = { matcher: ['/admin/:path*', '/api/:path*', '/preview/:path*'] };
