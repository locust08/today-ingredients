/** One address per page (no trailing slash or capitals, 301) and HTTPS-only for browsers. */
import { defineMiddleware } from 'astro:middleware';
import { redirectFor } from './lib/breadcrumbs';

export const onRequest = defineMiddleware(async (context, next) => {
  if (context.request.method === 'GET' || context.request.method === 'HEAD') {
    const to = redirectFor(context.url.pathname, context.url.search);
    if (to) return context.redirect(to, 301);
  }
  const response = await next();
  response.headers.set('Strict-Transport-Security', 'max-age=31536000');
  return response;
});
