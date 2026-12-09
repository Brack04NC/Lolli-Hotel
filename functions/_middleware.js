import { legacyTarget } from '../src/routes.mjs';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const target = ['GET', 'HEAD'].includes(request.method) && legacyTarget(url);
  if (target) {
    return new Response(null, {
      status: 301,
      headers: { Location: target, 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }
  const upstream = await next();
  const response = new Response(upstream.body, upstream);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}
