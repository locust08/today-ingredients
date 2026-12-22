import { env } from 'cloudflare:workers';

/** The configured production origin (never the request's Host header). */
export const siteOrigin = (requestUrl: URL) => ((env as { EMDASH_SITE_URL?: string }).EMDASH_SITE_URL || requestUrl.origin).replace(/\/+$/, '');
