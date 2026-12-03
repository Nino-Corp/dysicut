// Netlify's free plan injects a promotional HTML comment into <head>, which breaks
// React hydration (error #418). Remove it before the page reaches the browser.

type EdgeContext = { next: () => Promise<Response> };

const HOST_COMMENT = /\n?<!--\s*This site is hosted on Netlify[\s\S]*?-->/g;

export default async function stripHostComment(_request: Request, context: EdgeContext) {
  const response = await context.next();
  if (!response.headers.get("content-type")?.includes("text/html")) return response;

  const html = await response.text();
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");

  return new Response(html.replace(HOST_COMMENT, ""), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export const config = {
  path: "/*",
  // Static assets and API routes never carry the comment.
  excludedPath: ["/_next/*", "/api/*", "/brand/*", "/cuts/*"],
  method: "GET",
  // If this function fails, serve the page unchanged.
  onError: "bypass",
};
