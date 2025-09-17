// middleware.ts
import { createClient } from '@vercel/edge-config';

export const config = {
  matcher: ['/((?!_vercel|api|static|maintenance).*)'],
};

export async function middleware(request: Request) {
  const edgeConfig = createClient('ecfg_udlw8lytcvmhw4mgcxz8jglxppet');
  const isMaintenance = await edgeConfig.get('maintenance');

  if (isMaintenance) {
    // For Vercel Edge Functions without Next.js, use Response.redirect
    return Response.redirect(new URL('/maintenance', request.url), 307);
  }

  // Continue with the request
  return new Response(null, { status: 200 });
}