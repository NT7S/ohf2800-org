/**
 * open-hf-2800 Project Site (ohf2800.org) — Cloudflare Worker + Static Assets
 *
 * Routes:
 *   GET /api/health          — Service liveness check
 *   GET /api/latest-release  — Edge-cached latest public GitHub release metadata
 *   GET /sandbox/            — Interactive Browser DSP Sandbox (relaxed CSP for Tailwind CDN)
 *   GET /*                   — Static assets + SPA route fallback (/download, /frequencies, /specs, /docs)
 */

import {
  FALLBACK_RELEASE,
  formatReleasePayload,
  parseExpandedAssetsHtml,
  parseReleasesAtom,
  selectLatestPublicRelease,
} from "./release.js";

const RELEASE_CACHE_TTL_SEC = 600; // 10 minutes
const FALLBACK_ASSET_TTL_SEC = 86400; // 24 hours edge cache
const FALLBACK_ASSET_REV = "v0.6.1-3";
const SPA_ROUTES = new Set(["/download", "/frequencies", "/specs", "/docs"]);

// Allowlisted large static assets that can be edge-cached from the site repo
// if a partial/MCP deploy uploaded only the core text assets.
const FALLBACK_ASSET_MAP = new Map([
  ["/sandbox/", "public/sandbox/index.html"],
  ["/sandbox/index.html", "public/sandbox/index.html"],
  ["/images/gui-overview.webp", "public/images/gui-overview.webp"],
  ["/images/gui-deep-snr.webp", "public/images/gui-deep-snr.webp"],
  ["/images/gui-band-advisor.webp", "public/images/gui-band-advisor.webp"],
  ["/images/gui-rapid-qso.webp", "public/images/gui-rapid-qso.webp"],
  ["/images/gui-winlink.webp", "public/images/gui-winlink.webp"],
  ["/images/gui-setup.webp", "public/images/gui-setup.webp"],
  ["/images/gui-roundtable.webp", "public/images/gui-roundtable.webp"],
  ["/images/tui-chat-files.webp", "public/images/tui-chat-files.webp"],
  ["/images/tui-deep-snr.webp", "public/images/tui-deep-snr.webp"],
  ["/images/tui-roundtable.webp", "public/images/tui-roundtable.webp"],
  ["/images/og-card.jpg", "public/images/og-card.jpg"],
]);

function inferContentType(pathname) {
  const lower = pathname.toLowerCase();
  if (lower === "/" || lower.endsWith("/") || lower.endsWith(".html")) return "text/html; charset=utf-8";
  if (lower.endsWith(".css")) return "text/css; charset=utf-8";
  if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript; charset=utf-8";
  if (lower.endsWith(".json")) return "application/json; charset=utf-8";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  if (lower.endsWith(".txt")) return "text/plain; charset=utf-8";
  return null;
}

function withSecurityHeaders(response, pathname) {
  const headers = new Headers(response.headers);
  const existingCt = (headers.get("Content-Type") || "").trim();
  const baseCt = existingCt.split(";")[0].trim().toLowerCase();
  if (!baseCt || baseCt === "application/octet-stream") {
    const inferred = inferContentType(pathname);
    if (inferred) headers.set("Content-Type", inferred);
  }
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  const finalCt = (headers.get("Content-Type") || "").toLowerCase();
  if (finalCt.includes("text/html")) {
    const isSandbox = pathname === "/sandbox" || pathname.startsWith("/sandbox/");
    headers.set(
      "Content-Security-Policy",
      isSandbox
        ? "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.gstatic.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; media-src 'self' blob:; base-uri 'self'; form-action 'self'"
        : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://ohfd.org; base-uri 'self'; form-action 'self'"
    );
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Access-Control-Allow-Origin": "*",
      ...extraHeaders,
    },
  });
}

async function fetchWithTimeout(fetcher, url, opts = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetcher(url, { ...opts, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchLatestReleaseViaWeb(repo, fetcher) {
  const headers = {
    "User-Agent": "ohf2800.org-worker/1.0 (+https://ohf2800.org)",
    Accept: "application/atom+xml, text/html;q=0.9",
  };
  const atomRes = await fetchWithTimeout(
    fetcher,
    `https://github.com/${repo}/releases.atom`,
    { headers }
  );
  if (!atomRes.ok) return null;
  const atomXml = await atomRes.text();
  const chosen = selectLatestPublicRelease(parseReleasesAtom(atomXml, repo));
  if (!chosen) return null;

  const assetsRes = await fetchWithTimeout(
    fetcher,
    `https://github.com/${repo}/releases/expanded_assets/${encodeURIComponent(chosen.tag_name)}`,
    { headers }
  );
  if (!assetsRes.ok) return null;
  const assetsHtml = await assetsRes.text();
  const assets = parseExpandedAssetsHtml(assetsHtml, repo);
  if (assets.length === 0) return null;
  chosen.assets = assets;
  return formatReleasePayload(chosen, "github-web");
}

async function fetchLatestRelease(env, fetcher = fetch) {
  const repo = env.GITHUB_REPO || "NT7S/open-hf-2800";
  const apiUrl = `https://api.github.com/repos/${repo}/releases?per_page=10`;
  const apiHeaders = {
    "User-Agent": "ohf2800.org-worker/1.0 (+https://ohf2800.org)",
    Accept: "application/vnd.github+json",
  };
  if (env.GITHUB_TOKEN) {
    apiHeaders.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetchWithTimeout(fetcher, apiUrl, { headers: apiHeaders });
    if (res.ok) {
      const list = await res.json();
      const chosen = selectLatestPublicRelease(list);
      if (chosen) {
        return formatReleasePayload(chosen, "github");
      }
    }
  } catch {
    // Fall through to github.com Atom/expanded_assets lookup (avoids shared-IP 60/hr API rate limits)
  }

  try {
    const webPayload = await fetchLatestReleaseViaWeb(repo, fetcher);
    if (webPayload) return webPayload;
  } catch {
    // Fall through to static fallback snapshot
  }

  return formatReleasePayload(FALLBACK_RELEASE, "fallback");
}

async function handleLatestRelease(request, env, ctx) {
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request("https://ohf2800.org/api/latest-release?v=2");
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const payload = await fetchLatestRelease(env, env.FETCH_FN || fetch);
  const ttl = payload.source === "fallback" ? 60 : RELEASE_CACHE_TTL_SEC;
  const response = jsonResponse(payload, 200, {
    "Cache-Control": `public, max-age=${ttl}, s-maxage=${ttl}`,
  });

  if (cache && ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }
  return response;
}

async function fetchFallbackAsset(pathname, env, ctx) {
  const repoPath = FALLBACK_ASSET_MAP.get(pathname);
  if (!repoPath) return null;

  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(`https://ohf2800.org/__fallback${pathname}?rev=${FALLBACK_ASSET_REV}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const siteRepo = env.SITE_REPO || "NT7S/ohf2800-org";
  const rawUrl = `https://raw.githubusercontent.com/${siteRepo}/main/${repoPath}`;
  const fetcher = env.FETCH_FN || fetch;
  try {
    const upstream = await fetcher(rawUrl, {
      headers: { "User-Agent": "ohf2800.org-worker/1.0 (+https://ohf2800.org)" },
    });
    if (!upstream.ok) return null;
    const ct = inferContentType(pathname) || "application/octet-stream";
    const resp = withSecurityHeaders(
      new Response(upstream.body, {
        status: 200,
        headers: {
          "Content-Type": ct,
          "Cache-Control": `public, max-age=3600, s-maxage=${FALLBACK_ASSET_TTL_SEC}`,
        },
      }),
      pathname
    );
    if (cache && ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
    }
    return resp;
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const primaryHost = env.PRIMARY_HOST || "ohf2800.org";

    // Canonical www -> apex redirect
    if (url.hostname === `www.${primaryHost}`) {
      url.hostname = primaryHost;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    const pathname = url.pathname;

    if (pathname === "/sandbox") {
      return Response.redirect(`${url.origin}/sandbox/`, 301);
    }

    if (pathname === "/api/health") {
      return jsonResponse({
        ok: true,
        service: "ohf2800.org",
        ts: Math.floor(Date.now() / 1000),
      });
    }

    if (pathname === "/api/latest-release") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
      }
      return handleLatestRelease(request, env, ctx);
    }

    // SPA routes serve index.html
    const normalized = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
    if (SPA_ROUTES.has(normalized)) {
      const rootUrl = new URL("/", url.origin);
      const res = await env.ASSETS.fetch(new Request(rootUrl, request));
      return withSecurityHeaders(res, "/");
    }

    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404 && FALLBACK_ASSET_MAP.has(pathname)) {
      const fb = await fetchFallbackAsset(pathname, env, ctx);
      if (fb) return fb;
    }
    return withSecurityHeaders(assetRes, pathname);
  },
};
