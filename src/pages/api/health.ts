import type { APIRoute } from 'astro';

// Runs on the server (a Vercel function), not at build time.
export const prerender = false;

export const GET: APIRoute = () =>
  Response.json({ ok: true, time: new Date().toISOString() }, {
    headers: { 'Cache-Control': 'no-store' },
  });
