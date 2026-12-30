import { error } from '@sveltejs/kit';
import { apps } from '#lib/apps.js';

// The build creates a /games/... page for each link it finds on the home page.
export function load({ params }) {
  const app = apps.find((item) => item.slug === params.slug && item.screenshots);
  if (!app) error(404, 'Not found');
  return { app };
}
