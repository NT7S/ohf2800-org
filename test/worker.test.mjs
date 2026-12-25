import assert from "node:assert/strict";
import test from "node:test";

import { BANDPLANS } from "../public/bandplans.js";
import { FALLBACK_RELEASE, formatReleasePayload, selectLatestPublicRelease } from "../src/release.js";
import worker from "../src/index.js";

function createEnv(overrides = {}) {
  return {
    PRIMARY_HOST: "ohf2800.org",
    GITHUB_REPO: "NT7S/open-hf-2800",
    ASSETS: {
      async fetch(req) {
        const u = new URL(req.url);
        return new Response(`<html><body>ASSET:${u.pathname}</body></html>`, {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      },
    },
    ...overrides,
  };
}

test("Worker: canonical redirects, SPA routes, CSP, and MIME inference", async () => {
  const env = createEnv();

  const wwwRes = await worker.fetch(new Request("https://www.ohf2800.org/download"), env);
  assert.equal(wwwRes.status, 301);
  assert.equal(wwwRes.headers.get("Location"), "https://ohf2800.org/download");

  const sbRedir = await worker.fetch(new Request("https://ohf2800.org/sandbox"), env);
  assert.equal(sbRedir.status, 301);
  assert.equal(sbRedir.headers.get("Location"), "https://ohf2800.org/sandbox/");

  const dlRes = await worker.fetch(new Request("https://ohf2800.org/download"), env);
  assert.equal(dlRes.status, 200);
  assert.equal(await dlRes.text(), "<html><body>ASSET:/</body></html>");
  assert.match(dlRes.headers.get("Content-Security-Policy"), /connect-src 'self' https:\/\/ohfd\.org/);
  assert.doesNotMatch(dlRes.headers.get("Content-Security-Policy"), /gstatic/);

  const sbRes = await worker.fetch(new Request("https://ohf2800.org/sandbox/"), env);
  assert.equal(sbRes.status, 200);
  assert.match(sbRes.headers.get("Content-Security-Policy"), /https:\/\/www\.gstatic\.com/);

  const health = await (await worker.fetch(new Request("https://ohf2800.org/api/health"), env)).json();
  assert.equal(health.ok, true);
  assert.equal(health.service, "ohf2800.org");

  // Missing Content-Type fallback
  const bareEnv = createEnv({
    ASSETS: {
      async fetch() {
        return new Response(new Uint8Array([1, 2, 3, 4]), { status: 200 });
      },
    },
  });
  assert.equal(
    (await worker.fetch(new Request("https://ohf2800.org/images/gui-overview.webp"), bareEnv)).headers.get("Content-Type"),
    "image/webp"
  );
  assert.equal(
    (await worker.fetch(new Request("https://ohf2800.org/images/og-card.jpg"), bareEnv)).headers.get("Content-Type"),
    "image/jpeg"
  );
  assert.equal(
    (await worker.fetch(new Request("https://ohf2800.org/favicon.png"), bareEnv)).headers.get("Content-Type"),
    "image/png"
  );
});

test("Release selector: skips drafts and preview-* tags and classifies all 5 platforms + SDKs", async () => {
  const mockList = [
    { tag_name: "preview-0.6.2-beta.1-1", draft: false, prerelease: true, assets: [] },
    { tag_name: "v0.6.2-beta.1", draft: true, prerelease: true, assets: [] },
    FALLBACK_RELEASE,
  ];
  const picked = selectLatestPublicRelease(mockList);
  assert.equal(picked.tag_name, FALLBACK_RELEASE.tag_name);

  const formatted = formatReleasePayload(picked, "github");
  assert.equal(formatted.ok, true);
  assert.equal(formatted.platforms.windows.length, 2);
  assert.equal(formatted.platforms.linux_x86_64.length, 3);
  assert.equal(formatted.platforms.arch.length, 1);
  assert.equal(formatted.platforms.linux_arm64.length, 2);
  assert.equal(formatted.platforms.macos.length, 2);
  assert.equal(formatted.sdks.length, 4);
  assert.equal(formatted.sha256.name, "SHA256SUMS.txt");

  // Live Worker /api/latest-release falls back cleanly when upstream fails
  const failEnv = createEnv({
    FETCH_FN: async () => {
      throw new Error("network down");
    },
  });
  const res = await worker.fetch(new Request("https://ohf2800.org/api/latest-release"), failEnv);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.source, "fallback");
  assert.equal(body.tag, FALLBACK_RELEASE.tag_name);

  // When api.github.com is rate-limited (403), Worker falls back to github.com releases.atom + expanded_assets
  const atomEnv = createEnv({
    FETCH_FN: async (url) => {
      const s = String(url);
      if (s.includes("api.github.com")) {
        return new Response('{"message":"API rate limit exceeded"}', { status: 403 });
      }
      if (s.endsWith("/releases.atom")) {
        return new Response(
          `<feed><entry><title>preview</title><updated>2026-12-25T00:00:00Z</updated><link href="https://github.com/NT7S/open-hf-2800/releases/tag/preview-0.6.2-1"/></entry>` +
            `<entry><title>open-hf-2800 v0.6.1-beta.9</title><updated>2026-12-25T01:00:00Z</updated><link href="https://github.com/NT7S/open-hf-2800/releases/tag/v0.6.1-beta.9"/></entry></feed>`,
          { status: 200 }
        );
      }
      if (s.includes("/releases/expanded_assets/v0.6.1-beta.9")) {
        return new Response(
          `<a href="/NT7S/open-hf-2800/releases/download/v0.6.1-beta.9/open-hf-2800-0.6.1-beta.9-windows-x64-setup.exe">win</a>` +
            `<a href="/NT7S/open-hf-2800/releases/download/v0.6.1-beta.9/open-hf-2800-0.6.1-beta.9-linux-x86_64.deb">deb</a>` +
            `<a href="/NT7S/open-hf-2800/releases/download/v0.6.1-beta.9/SHA256SUMS.txt">sums</a>`,
          { status: 200 }
        );
      }
      return new Response("not found", { status: 404 });
    },
  });
  const webRes = await worker.fetch(new Request("https://ohf2800.org/api/latest-release"), atomEnv);
  assert.equal(webRes.status, 200);
  const webBody = await webRes.json();
  assert.equal(webBody.ok, true);
  assert.equal(webBody.source, "github-web");
  assert.equal(webBody.tag, "v0.6.1-beta.9");
  assert.equal(webBody.platforms.windows.length, 1);
  assert.equal(webBody.platforms.linux_x86_64.length, 1);
  assert.equal(webBody.sha256.name, "SHA256SUMS.txt");

  // Method check
  const postRes = await worker.fetch(new Request("https://ohf2800.org/api/latest-release", { method: "POST" }), failEnv);
  assert.equal(postRes.status, 405);
});

test("Bandplans: all 6 regional profiles exported with valid Wide & Narrow presets", () => {
  assert.equal(BANDPLANS.length, 6);
  const ids = BANDPLANS.map((p) => p.id);
  assert.deepEqual(ids, ["us-fcc", "uk-rsgb", "iaru-r1", "iaru-r2", "iaru-r3", "unrestricted"]);
  for (const p of BANDPLANS) {
    assert.ok(p.calling.length >= 20, `${p.id} calling count=${p.calling.length}`);
    assert.ok(p.calling.some((c) => c.mode === "wide"));
    assert.ok(p.calling.some((c) => c.mode === "narrow"));
  }
});

test("Fallback asset handler: serves allowlisted images/sandbox with proper MIME & CSP and rejects unknown paths", async () => {
  const env = createEnv({
    ASSETS: {
      async fetch() {
        return new Response("Not Found", { status: 404 });
      },
    },
    FETCH_FN: async (url) => {
      assert.match(String(url), /^https:\/\/raw\.githubusercontent\.com\/NT7S\/ohf2800-org\/main\/public\//);
      if (String(url).endsWith("sandbox/index.html")) {
        return new Response("<html><body>SANDBOX</body></html>", { status: 200 });
      }
      return new Response(new Uint8Array([82, 73, 70, 70]), { status: 200 });
    },
  });

  const img = await worker.fetch(new Request("https://ohf2800.org/images/gui-overview.webp"), env);
  assert.equal(img.status, 200);
  assert.equal(img.headers.get("Content-Type"), "image/webp");
  assert.equal(img.headers.get("X-Content-Type-Options"), "nosniff");

  const sb = await worker.fetch(new Request("https://ohf2800.org/sandbox/"), env);
  assert.equal(sb.status, 200);
  assert.equal(sb.headers.get("Content-Type"), "text/html; charset=utf-8");
  assert.match(sb.headers.get("Content-Security-Policy"), /https:\/\/www\.gstatic\.com/);

  const miss = await worker.fetch(new Request("https://ohf2800.org/images/../../etc/passwd"), env);
  assert.equal(miss.status, 404);
});
