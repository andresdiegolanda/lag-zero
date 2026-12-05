// The Worker of Lag Zero (records 0001 and 0002).
// Every request passes through here, and a file of site/ goes out only to a request that Access let through.
// It stores nothing and writes no log: who the reader is stays in the token.
import { configured, signedIn } from "./access.mjs";

const ON_EVERY_FILE = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
};

function refuse(status, text, more = {}) {
  return new Response(text + "\n", {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...more },
  });
}

export async function handle(request, env) {
  if (!configured(env)) return refuse(503, "Lag Zero is not configured yet.");
  if (new URL(request.url).origin !== env.APP_ORIGIN) return refuse(404, "Not found.");
  if (!(await signedIn(request, env))) return refuse(403, "Sign in to open Lag Zero.");
  if (request.method !== "GET" && request.method !== "HEAD") return refuse(405, "Method not allowed.", { Allow: "GET, HEAD" });
  const file = await env.ASSETS.fetch(request);
  const response = new Response(file.body, file);
  for (const [name, value] of Object.entries(ON_EVERY_FILE)) response.headers.set(name, value);
  return response;
}

export default { fetch: handle };
