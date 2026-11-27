import {NextRequest, NextResponse} from 'next/server';
import {randomBytes} from 'node:crypto';
export function proxy(request:NextRequest){
 const nonce=randomBytes(16).toString('base64');
 // Only the document gets this policy; proxied API/static responses retain backend policies.
 // Existing CSS uses inline styles; script execution remains nonce-restricted.
 const csp=["default-src 'self'",`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${process.env.NODE_ENV==='development'?" 'unsafe-eval'":''}`,"style-src 'self' 'unsafe-inline'","font-src 'self'","img-src 'self' data: blob:","connect-src 'self'","object-src 'none'","base-uri 'none'","frame-ancestors 'none'","frame-src 'self' blob:"].join('; ');
 const headers=new Headers(request.headers);headers.set('x-nonce',nonce);headers.set('Content-Security-Policy',csp);
 const response=NextResponse.next({request:{headers}});response.headers.set('Content-Security-Policy',csp);return response;
}
export const config={matcher:['/']};
