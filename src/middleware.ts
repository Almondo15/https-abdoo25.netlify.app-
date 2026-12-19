import { NextRequest, NextResponse } from 'next/server';
export function middleware(request:NextRequest){ if(request.nextUrl.pathname.startsWith('/admin')||request.nextUrl.pathname.startsWith('/api/admin')){ if(!request.cookies.has('rawasy_session')){ if(request.nextUrl.pathname.startsWith('/api/')) return NextResponse.json({error:'Unauthorized'}, {status:401}); const url=new URL('/login',request.url); url.searchParams.set('next',request.nextUrl.pathname); return NextResponse.redirect(url); } } return NextResponse.next(); }
export const config={matcher:['/admin/:path*','/api/admin/:path*']};
