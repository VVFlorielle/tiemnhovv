interface Env {
  ASSETS: {
    fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
  };
}

async function serveAppHtml(env: Env, origin: string, appPrefix: '/tiem-hoa/' | '/bummi/'): Promise<Response> {
  const res = await env.ASSETS.fetch(new URL(appPrefix, origin));
  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get('location');
    if (loc) {
      return env.ASSETS.fetch(new URL(loc, origin));
    }
  }
  return res;
}

export const onRequest = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const { request, env } = context;
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    return env.ASSETS.fetch(request);
  }

  const url = new URL(request.url);
  const { pathname, search, origin } = url;

  // Canonical subpath redirects & legacy /hoa -> /tiem-hoa, /tiem-an-vat | /an-vat -> /bummi
  if (pathname === '/tiem-hoa') {
    return Response.redirect(`${origin}/tiem-hoa/${search}`, 301);
  }
  if (pathname === '/bummi') {
    return Response.redirect(`${origin}/bummi/${search}`, 301);
  }
  if (pathname === '/hoa' || pathname.startsWith('/hoa/')) {
    const rest = pathname.slice('/hoa'.length);
    return Response.redirect(`${origin}/tiem-hoa${rest || '/'}${search}`, 301);
  }
  if (pathname === '/tiem-an-vat' || pathname.startsWith('/tiem-an-vat/')) {
    const rest = pathname.slice('/tiem-an-vat'.length);
    return Response.redirect(`${origin}/bummi${rest || '/'}${search}`, 301);
  }
  if (pathname === '/an-vat' || pathname.startsWith('/an-vat/')) {
    const rest = pathname.slice('/an-vat'.length);
    return Response.redirect(`${origin}/bummi${rest || '/'}${search}`, 301);
  }

  // Handle sub-path SPA routes BEFORE env.ASSETS.fetch (Cloudflare SPA mode intercepts unknown routes with root /index.html)
  const isStaticAsset = /\.[a-z0-9]{1,8}$/i.test(pathname);
  if (!isStaticAsset) {
    if (pathname.startsWith('/tiem-hoa/')) {
      return serveAppHtml(env, origin, '/tiem-hoa/');
    }
    if (pathname.startsWith('/bummi/')) {
      return serveAppHtml(env, origin, '/bummi/');
    }
  }

  return env.ASSETS.fetch(request);
};
