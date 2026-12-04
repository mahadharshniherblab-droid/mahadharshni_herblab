// Cloudflare Pages Function: proxies every /api/* request to the Render
// backend, so the browser only ever talks to this site's own domain -
// same behavior the Netlify _redirects proxy rule gave us before.
const BACKEND = 'https://mahadharshni-herblab.onrender.com';

export async function onRequest({ request }) {
  const url = new URL(request.url);
  const target = BACKEND + url.pathname + url.search;

  const init = {
    method: request.method,
    headers: request.headers,
    body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer()
  };

  const response = await fetch(target, init);
  // Clone so we can safely forward the backend's response as-is.
  const body = await response.arrayBuffer();
  return new Response(body, {
    status: response.status,
    headers: response.headers
  });
}
