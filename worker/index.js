// Cloudflare Worker entry point. Every request either goes to the Render
// backend (if it's an /api/* call) or is served as a static file from the
// built client (client/dist), so the browser only ever sees this one domain.
const BACKEND = 'https://mahadharshni-herblab.onrender.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      const target = BACKEND + url.pathname + url.search;
      const init = {
        method: request.method,
        headers: request.headers,
        body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.clone().arrayBuffer()
      };
      const response = await fetch(target, init);
      return new Response(response.body, { status: response.status, headers: response.headers });
    }

    return env.ASSETS.fetch(request);
  }
};
