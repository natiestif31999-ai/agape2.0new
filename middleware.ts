import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: ['/((dashboard|beneficiaries|inventory|chat|reports|notifications|users|settings|profile)(/.*)?)']
};

export async function middleware(req: NextRequest) {
  const accessToken = req.cookies.get('sb-access-token')?.value;
  const refreshToken = req.cookies.get('sb-refresh-token')?.value;

  if (!accessToken && !refreshToken) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = '/login';
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}
