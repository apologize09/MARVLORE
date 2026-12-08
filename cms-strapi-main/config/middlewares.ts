import type { Core } from '@strapi/strapi';
import { resolveCorsOrigins } from './cors-origins';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => [
  'strapi::logger',
  'strapi::errors',
  {
    // Allow Cursor / IDE Simple Browser preview (iframe) to open /admin locally.
    name: 'strapi::security',
    config: {
      frameguard: false,
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'frame-ancestors': ["'self'", '*'],
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      // env.array replaces defaults when CORS_ORIGIN is set — merge site origins back in.
      origin: resolveCorsOrigins(env.array('CORS_ORIGIN', [])),
      credentials: true,
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
  // After query parse so we can inject CM relation filters.
  'global::work-category-relation-filter',
  'global::work-public-cache',
];

export default config;
