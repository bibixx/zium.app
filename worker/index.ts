interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const STATIC_PATHS = ["/images/", "/assets/"];

// Only runs when no static file matched. The SPA fallback would answer missing files with index.html and a 200.
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (STATIC_PATHS.some((path) => pathname.startsWith(path))) {
      return new Response(null, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
