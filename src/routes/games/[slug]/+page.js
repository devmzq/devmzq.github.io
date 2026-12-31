import { error } from '@sveltejs/kit';
import { apps } from '#lib/apps.js';

export function load({ params }) {
  const app = apps.find((item) => item.slug === params.slug && item.screenshots);
  if (!app) error(404, 'Not found');
  return { app };
}
