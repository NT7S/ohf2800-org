/**
 * ohf2800.org frontend controller — SPA routing, auto-updating GitHub Releases
 * download cards, interactive GUI/TUI screenshot gallery, regional bandplan explorer,
 * and live OHFD skimmer status pill.
 */

import { BANDPLANS } from "./bandplans.js";

const GALLERY_ITEMS = [
  {
    id: "gui-overview",
    tab: "Main Window",
    src: "/images/gui-overview.webp?v=061",
    caption: "ohf-gui v0.6.1 Main Window — 30–144 Hz GPU waterfall & spectrum scope (with S1–S4 + OHFD sub-band), live 16-APSK constellation, H(f) coaching sparkline, TX CLEAN EVM self-check, Coord QSY, QSL Studio, and Chat & Resumable Files.",
  },
  {
    id: "gui-deep-snr",
    tab: "Deep-SNR (OHFD)",
    src: "/images/gui-deep-snr.webp?v=061b6",
    caption: "Deep-SNR (OHFD30 / OHFD60 / OHFD120) — Zoomed 200 Hz slow waterfall (0.78 Hz/bin) decoding asynchronous beacons, balloon telemetry (SondeHub), weather, and short text down to −28 dB SNR, with independent TX drive backoff and attended repeating TX sequencer (tier cycling, PA cool-down, jitter, spread offset & power stepping).",
  },
  {
    id: "gui-band-advisor",
    tab: "Band Advisor",
    src: "/images/gui-band-advisor.webp?v=061",
    caption: "Best-Band & Propagation Advisor — Offline-first physics + ML HF propagation forecast with live NOAA SWPC SFI/Kp solar indices, live overheard spot fusion, and one-click CAT Tune.",
  },
  {
    id: "gui-rapid-qso",
    tab: "Rapid QSO",
    src: "/images/gui-rapid-qso.webp?v=061",
    caption: "4-Slot Rapid QSO — POTA/SOTA/contest fast exchange across four simultaneous 500 Hz slots with editable CQ message, micro-beacons, and automatic ADIF logging.",
  },
  {
    id: "gui-roundtable",
    tab: "Roundtable",
    src: "/images/gui-roundtable.webp?v=061",
    caption: "#TALKGROUP Roundtable & Bulletins — Shared-channel NAV/CSMA group chat, attended 1-hop skip-zone relay, and SHA-256 verified FLAMP-style multicast bulletins.",
  },
  {
    id: "gui-winlink",
    tab: "Winlink / Pat",
    src: "/images/gui-winlink.webp?v=061",
    caption: "Winlink / Pat & KISS TNC Bridge — Built-in VARA-HF-compatible TCP TNC (:8300/:8301) with multi-TRX portable isolation and KISS-over-TCP (:8100) for Winlink P2P email, Pat, and BPQ32.",
  },
  {
    id: "gui-setup",
    tab: "Setup & Bandplans",
    src: "/images/gui-setup.webp?v=061",
    caption: "Setup & Calibration — Country/regional bandplan profiles (US FCC, UK RSGB, IARU R1/R2/R3), opt-in PSKReporter, OHFD iGate & ohfd.org directory, ML telemetry, ACM/BUSY policy, CAT/PTT, and USB-DATA audio.",
  },
  {
    id: "tui-chat",
    tab: "TUI: Chat & Files",
    src: "/images/tui-chat-files.webp?v=061",
    caption: "ohf-tui v0.6.1 (Native Terminal UI) — Keyboard-first ratatui client sharing full feature parity with ohf-gui; attaches to a headless ohf-modemd over SSH/LAN or runs locally with --local.",
  },
  {
    id: "tui-deep-snr",
    tab: "TUI: Deep-SNR",
    src: "/images/tui-deep-snr.webp?v=061b6",
    caption: "ohf-tui Tab 7: Deep-SNR (OHFD) — Live Unicode slow waterfall, independent TX drive backoff, attended repeating TX sequencer ([r]×2 or /ohfd repeat), and OHFD30/60/120 decodes over a plain SSH session on a Raspberry Pi.",
  },
  {
    id: "tui-roundtable",
    tab: "TUI: Roundtable",
    src: "/images/tui-roundtable.webp?v=061",
    caption: "ohf-tui Roundtable & Bulletins — Full #TALKGROUP and multicast bulletin workflow over a low-bandwidth SSH session.",
  },
];

const PLATFORM_META = {
  windows: {
    title: "Windows 10 / 11 (x64)",
    summary: "Per-user installer (no admin required) or portable zip. Bundles Hamlib 4.7.2 rigctld.exe and upgrades cleanly over v0.4.x.",
    cmd: "# After installing, launch open-hf-2800 from Start Menu, or run ohf-tui.exe",
    note: "Unsigned open-source beta: click More info → Run anyway in SmartScreen. See WINDOWS.md for audio/Zero-ALC walkthrough.",
  },
  linux_x86_64: {
    title: "Debian / Ubuntu Linux (x86_64)",
    summary: "Native .deb package (includes systemd ohf-modemd.service), portable .AppImage, or .tar.gz bundle.",
    cmd: "sudo apt install ./open-hf-2800-*-linux-x86_64.deb\nohf-gui   # or: ohf-tui --local",
    note: "AppImage runs anywhere: chmod +x Open-HF-2800-*.AppImage && ./Open-HF-2800-*.AppImage (pass --tui for terminal mode).",
  },
  arch: {
    title: "Arch Linux / Omarchy (x86_64)",
    summary: "Native pacman package (.pkg.tar.zst) with ohf-gui, ohf-tui, ohf-modemd, ohfd-decode, and systemd service.",
    cmd: "sudo pacman -U ./open-hf-2800-*-x86_64.pkg.tar.zst\nohf-gui   # or: ohf-tui --local",
    note: "Also buildable locally from packaging/arch/PKGBUILD via makepkg -si.",
  },
  linux_arm64: {
    title: "Raspberry Pi 4 / 5 (Linux ARM64)",
    summary: "Native aarch64 NEON SIMD build (.deb or .tar.gz) for desktop ohf-gui or headless ohf-modemd + SSH ohf-tui.",
    cmd: "sudo apt install ./open-hf-2800-*-linux-arm64.deb\n# Headless: edit /etc/open-hf-2800/modemd.env (set CALLSIGN & hw: ALSA device)",
    note: "Headless systemd runs outside desktop PipeWire/PulseAudio — select an hw:/plughw: ALSA device from ohf-modemd --list-audio.",
  },
  macos: {
    title: "macOS Apple Silicon (ARM64)",
    summary: "Drag-and-drop open-hf-2800.app disk image (.dmg) or tarball (.tar.gz) for M1/M2/M3/M4 Macs.",
    cmd: "xattr -dr com.apple.quarantine /Applications/open-hf-2800.app",
    note: "Ad-hoc signed open-source beta: on first launch right-click open-hf-2800.app → Open, or clear quarantine with the command above.",
  },
};

const state = {
  route: "overview",
  release: null,
  detectedOs: detectOs(),
  galleryIdx: 0,
  selectedProfileId: "us-fcc",
  freqMode: "all",
};

function detectOs() {
  const ua = (navigator.userAgent || "").toLowerCase();
  const plat = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  if (plat.includes("win") || ua.includes("windows")) return "windows";
  if (plat.includes("mac") || ua.includes("macintosh")) return "macos";
  if (ua.includes("aarch64") || ua.includes("arm64") || plat.includes("aarch64")) return "linux_arm64";
  if (ua.includes("arch")) return "arch";
  if (plat.includes("linux") || ua.includes("linux")) return "linux_x86_64";
  return "linux_x86_64";
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  for (const c of Array.isArray(children) ? children : [children]) {
    if (c === null || c === undefined) continue;
    node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return node;
}

function formatMb(bytes) {
  if (!bytes) return "";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDateUtc(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toISOString().slice(0, 10) + " UTC";
  } catch {
    return "";
  }
}

/* ==================== ROUTING ==================== */

const ROUTE_HERO = {
  overview: {
    title: "Open-Source High-Speed HF Data — Built for Real 100 W SSB Rigs.",
    sub: "open-hf-2800 is an MIT-licensed, cross-platform HF digital modem engineered from scratch for the 2.8 kHz bandwidth limit — delivering up to 10.5 kbps PHY burst (~6.5–7.5 kbps sustained L2) on stock Class AB transceivers, 500 Hz narrowband gears down to 80 bps, and −28 dB OHFD weak-signal beacons with zero NTP/GPS clock sync.",
    showMetrics: true,
  },
  download: {
    title: "Download open-hf-2800 (Public Beta)",
    sub: "Native Rust packages for Windows, Debian/Ubuntu, Arch/Omarchy, Raspberry Pi ARM64, and macOS Apple Silicon — zero Python or runtime installs required.",
    showMetrics: false,
  },
  frequencies: {
    title: "Regional Bandplan Profiles & Calling Frequencies",
    sub: "Split Wide (2.8 / 2.7 kHz) and Narrow (500 Hz) + OHFD (+2.6 kHz) calling frequencies across US FCC, UK RSGB, and IARU Region 1/2/3 profiles.",
    showMetrics: false,
  },
  specs: {
    title: "Open Specification, Part 97 Compliance & C ABI SDK",
    sub: "Public § 97.309(a)(4) wire specifications (OHF-001..OHF-004), bench-verified IC-7300/IC-705 spectrum compliance, and the embeddable libohf C library.",
    showMetrics: false,
  },
  docs: {
    title: "Operator Guides, Architecture & Research Docs",
    sub: "Everything you need to get on the air, tune Zero-ALC audio, run a headless Winlink TNC or OHFD skimmer, or build a clockless solar MEPT.",
    showMetrics: false,
  },
};

function routeFromPath(pathname) {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/download") return "download";
  if (p === "/frequencies") return "frequencies";
  if (p === "/specs") return "specs";
  if (p === "/docs") return "docs";
  return "overview";
}

function setRoute(route, pushState = false) {
  state.route = route;
  if (pushState) {
    const path = route === "overview" ? "/" : `/${route}`;
    if (window.location.pathname !== path) {
      history.pushState({ route }, "", path);
    }
    window.scrollTo(0, 0);
  }

  for (const id of ["overview", "download", "frequencies", "specs", "docs"]) {
    document.getElementById(`view-${id}`).classList.toggle("active", id === route);
  }
  for (const a of document.querySelectorAll(".nav-links a[data-route]")) {
    a.classList.toggle("active", a.dataset.route === route);
  }

  const h = ROUTE_HERO[route] || ROUTE_HERO.overview;
  document.getElementById("hero-title").textContent = h.title;
  document.getElementById("hero-sub").textContent = h.sub;
  document.getElementById("hero-metrics").style.display = h.showMetrics ? "" : "none";
  document.getElementById("hero-actions").style.display = h.showMetrics ? "" : "none";
}

/* ==================== GALLERY ==================== */

function renderGallery() {
  const tabs = document.getElementById("gallery-tabs");
  const img = document.getElementById("gallery-img");
  const cap = document.getElementById("gallery-caption");
  tabs.replaceChildren();

  GALLERY_ITEMS.forEach((item, idx) => {
    tabs.appendChild(
      el("button", {
        class: `chip${idx === state.galleryIdx ? " active" : ""}`,
        text: item.tab,
        onclick: () => {
          state.galleryIdx = idx;
          renderGallery();
        },
      })
    );
  });

  const active = GALLERY_ITEMS[state.galleryIdx] || GALLERY_ITEMS[0];
  img.src = active.src;
  img.alt = active.caption;
  cap.textContent = active.caption;
}

/* ==================== DOWNLOADS ==================== */

function renderPlatformCard(key, items, isDetected) {
  const meta = PLATFORM_META[key];
  const buttons = (items || []).map((entry) =>
    el("a", {
      class: `btn${entry.recommended ? " primary" : " subtle"}`,
      href: entry.asset.url,
      rel: "noopener",
    }, [
      entry.label,
      el("span", { class: "dl-size", text: formatMb(entry.asset.size) }),
    ])
  );

  return el("div", { class: `card${isDetected ? " highlight" : ""}` }, [
    el("div", { class: "card-header", style: "margin-bottom:0.5rem;" }, [
      el("h3", { style: "margin:0;", text: meta.title }),
      isDetected ? el("span", { class: "tag ok", text: "Detected OS" }) : null,
    ]),
    el("p", { class: "small muted", style: "margin:0;", text: meta.summary }),
    el("div", { class: "dl-buttons" }, buttons),
    el("pre", { class: "code-block", text: meta.cmd }),
    el("p", { class: "small muted", style: "margin:0.55rem 0 0;", text: meta.note }),
  ]);
}

function renderDownloads() {
  const rel = state.release;
  if (!rel) return;

  const betaBadge = document.getElementById("beta-version-tag");
  if (betaBadge) betaBadge.textContent = rel.tag;

  const dlTag = document.getElementById("dl-tag");
  dlTag.textContent = `${rel.tag}${rel.prerelease ? " · Public Beta" : ""}`;
  document.getElementById("dl-date").textContent = rel.published_at
    ? `Published ${formatDateUtc(rel.published_at)}`
    : "";
  document.getElementById("dl-release-notes").href = rel.url;
  if (rel.sha256) {
    document.getElementById("dl-sha256").href = rel.sha256.url;
  }

  // Update Hero CTA with detected OS + tag
  const osNames = {
    windows: "Windows",
    linux_x86_64: "Linux",
    arch: "Arch Linux",
    linux_arm64: "Raspberry Pi",
    macos: "macOS",
  };
  const heroBtn = document.getElementById("hero-dl-btn");
  if (heroBtn) {
    heroBtn.textContent = `Download ${rel.tag} for ${osNames[state.detectedOs] || "Your OS"} →`;
  }

  // Detected OS featured card
  const detectedWrap = document.getElementById("dl-detected-wrap");
  detectedWrap.replaceChildren();
  const detItems = rel.platforms[state.detectedOs];
  if (detItems && detItems.length > 0) {
    detectedWrap.appendChild(renderPlatformCard(state.detectedOs, detItems, true));
  }

  // Remaining platform cards
  const grid = document.getElementById("dl-platforms-grid");
  grid.replaceChildren();
  const allOrder = ["windows", "linux_x86_64", "arch", "linux_arm64", "macos"];
  for (const key of allOrder) {
    if (key === state.detectedOs) continue;
    const items = rel.platforms[key];
    if (items && items.length > 0) {
      grid.appendChild(renderPlatformCard(key, items, false));
    }
  }

  // C ABI SDK downloads
  const sdkWrap = document.getElementById("dl-sdk-buttons");
  sdkWrap.replaceChildren();
  for (const s of rel.sdks || []) {
    sdkWrap.appendChild(
      el("a", { class: "btn tiny subtle", href: s.asset.url, rel: "noopener" }, [
        s.label,
        el("span", { class: "dl-size", text: formatMb(s.asset.size) }),
      ])
    );
  }
}

const GH_RELEASE_CACHE_KEY = "ohf2800_gh_release_v1";
const GH_RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;

function formatGithubReleaseClient(rel) {
  const assets = Array.isArray(rel?.assets) ? rel.assets : [];
  const find = (re) => {
    const m = assets.find((a) => re.test(a.name || ""));
    return m ? { name: m.name, size: Number(m.size) || 0, url: m.browser_download_url } : null;
  };
  return {
    ok: true,
    source: "github-client",
    tag: rel.tag_name,
    name: rel.name || `open-hf-2800 ${rel.tag_name}`,
    published_at: rel.published_at || null,
    prerelease: Boolean(rel.prerelease),
    url: rel.html_url || `https://github.com/NT7S/open-hf-2800/releases/tag/${rel.tag_name}`,
    platforms: {
      windows: [
        { label: "Windows x64 Installer (.exe)", recommended: true, asset: find(/windows-x64-setup\.exe$/i) },
        { label: "Windows x64 Portable (.zip)", recommended: false, asset: find(/windows-x64-portable\.zip$/i) },
      ].filter((x) => x.asset),
      linux_x86_64: [
        { label: "Debian / Ubuntu x86_64 (.deb)", recommended: true, asset: find(/linux-x86_64\.deb$/i) },
        { label: "Portable AppImage (x86_64)", recommended: false, asset: find(/x86_64\.AppImage$/i) },
        { label: "Linux x86_64 Tarball (.tar.gz)", recommended: false, asset: find(/linux-x86_64\.tar\.gz$/i) },
      ].filter((x) => x.asset),
      arch: [
        { label: "Arch / Omarchy x86_64 (.pkg.tar.zst)", recommended: true, asset: find(/\.pkg\.tar\.zst$/i) },
      ].filter((x) => x.asset),
      linux_arm64: [
        { label: "Raspberry Pi / ARM64 (.deb)", recommended: true, asset: find(/linux-arm64\.deb$/i) },
        { label: "Linux ARM64 Tarball (.tar.gz)", recommended: false, asset: find(/linux-arm64\.tar\.gz$/i) },
      ].filter((x) => x.asset),
      macos: [
        { label: "macOS Apple Silicon (.dmg)", recommended: true, asset: find(/macos-arm64\.dmg$/i) },
        { label: "macOS Apple Silicon (.tar.gz)", recommended: false, asset: find(/macos-arm64\.tar\.gz$/i) },
      ].filter((x) => x.asset),
    },
    sdks: [
      { label: "Linux x86_64 C SDK (.tar.gz)", asset: find(/linux-x86_64-sdk\.tar\.gz$/i) },
      { label: "Linux ARM64 C SDK (.tar.gz)", asset: find(/linux-arm64-sdk\.tar\.gz$/i) },
      { label: "macOS ARM64 C SDK (.tar.gz)", asset: find(/macos-arm64-sdk\.tar\.gz$/i) },
      { label: "Windows x64 C SDK (.zip)", asset: find(/windows-x64-sdk\.zip$/i) },
    ].filter((x) => x.asset),
    sha256: find(/^SHA256SUMS\.txt$/),
  };
}

async function loadReleaseFromGithubDirect() {
  try {
    const cachedRaw = sessionStorage.getItem(GH_RELEASE_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && cached.ts && Date.now() - cached.ts < GH_RELEASE_CACHE_TTL_MS && cached.data?.tag) {
        return cached.data;
      }
    }
  } catch {
    // Ignore storage errors (private browsing, etc.)
  }

  try {
    const res = await fetch("https://api.github.com/repos/NT7S/open-hf-2800/releases?per_page=10", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const list = await res.json();
    if (!Array.isArray(list)) return null;
    const chosen = list.find((r) => r && !r.draft && r.tag_name && !String(r.tag_name).startsWith("preview-"));
    if (!chosen) return null;
    const formatted = formatGithubReleaseClient(chosen);
    try {
      sessionStorage.setItem(GH_RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: formatted }));
    } catch {
      // Ignore storage quota errors
    }
    return formatted;
  } catch {
    return null;
  }
}

async function loadLatestRelease() {
  let edgeData = null;
  try {
    const res = await fetch("/api/latest-release");
    const data = await res.json();
    if (data && data.ok) {
      edgeData = data;
      state.release = data;
      renderDownloads();
    }
  } catch {
    // Fall through to direct GitHub client lookup
  }

  // If the edge Worker hit Cloudflare's shared-IP GitHub API rate limit, query api.github.com
  // directly from the visitor's own browser IP (60 req/hr per visitor, cached 10m in sessionStorage).
  if (!edgeData || edgeData.source !== "github") {
    const live = await loadReleaseFromGithubDirect();
    if (live) {
      state.release = live;
      renderDownloads();
    }
  }
}

/* ==================== FREQUENCIES ==================== */

function renderFrequencies() {
  const tabs = document.getElementById("profile-tabs");
  tabs.replaceChildren();
  for (const p of BANDPLANS) {
    tabs.appendChild(
      el("button", {
        class: `chip${p.id === state.selectedProfileId ? " active" : ""}`,
        text: p.name,
        onclick: () => {
          state.selectedProfileId = p.id;
          renderFrequencies();
        },
      })
    );
  }

  const profile = BANDPLANS.find((p) => p.id === state.selectedProfileId) || BANDPLANS[0];
  const metaBox = document.getElementById("profile-meta");
  metaBox.replaceChildren(
    el("div", { style: "display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;align-items:center;" }, [
      el("strong", { text: profile.name }),
      el("span", { class: "tag wide", text: `Wide max BW: ${profile.wide_max_bw_hz} Hz · Narrow: 500 Hz` }),
    ]),
    el("p", { class: "small muted", text: `${profile.authority} — ${profile.summary}` })
  );

  const tbody = document.getElementById("freq-tbody");
  tbody.replaceChildren();
  const rows = profile.calling.filter((c) => {
    if (state.freqMode === "wide") return c.mode === "wide";
    if (state.freqMode === "narrow") return c.mode === "narrow";
    return true;
  });

  for (const c of rows) {
    const dialMhz = (c.dial_hz / 1e6).toFixed(4) + " MHz";
    const isNarrow = c.mode === "narrow";
    const ohfdCenter = isNarrow ? ((c.dial_hz + 2600) / 1e6).toFixed(4) + " MHz" : "—";
    const copyBtn = el("button", {
      class: "btn tiny",
      text: "Copy Hz",
      onclick: async () => {
        try {
          await navigator.clipboard.writeText(String(c.dial_hz));
          copyBtn.textContent = "Copied!";
          setTimeout(() => { copyBtn.textContent = "Copy Hz"; }, 1200);
        } catch {
          copyBtn.textContent = String(c.dial_hz);
        }
      },
    });

    tbody.appendChild(
      el("tr", {}, [
        el("td", { class: "mono", style: "font-weight:700;", text: c.label }),
        el("td", {}, el("span", {
          class: `tag ${isNarrow ? "narrow" : "wide"}`,
          text: isNarrow ? "NARROW + OHFD" : "WIDE",
        })),
        el("td", { class: "mono", text: dialMhz }),
        el("td", { class: "mono muted", text: ohfdCenter }),
        el("td", { class: "small muted", text: c.note }),
        el("td", {}, copyBtn),
      ])
    );
  }
}

/* ==================== LIVE OHFD.ORG STATUS PILL ==================== */

async function loadOhfdStatus() {
  try {
    const res = await fetch("https://ohfd.org/api/v1/skimmers");
    if (!res.ok) return;
    const data = await res.json();
    if (!data?.ok || !data.summary) return;
    const active = (data.summary.online || 0) + (data.summary.listed || 0);
    if (active > 0) {
      document.getElementById("ohfd-pill-text").textContent =
        `OHFD Live · ${data.summary.online} online / ${data.summary.listed} listed →`;
    }
  } catch {
    // Non-blocking: default pill text stays clean
  }
}

/* ==================== INIT ==================== */

function init() {
  for (const a of document.querySelectorAll("a[data-route]")) {
    a.addEventListener("click", (ev) => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      setRoute(a.dataset.route, true);
    });
  }
  window.addEventListener("popstate", () => {
    setRoute(routeFromPath(window.location.pathname), false);
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  document.getElementById("gallery-img").addEventListener("click", () => {
    const active = GALLERY_ITEMS[state.galleryIdx] || GALLERY_ITEMS[0];
    lightboxImg.src = active.src;
    lightboxImg.alt = active.caption;
    lightbox.classList.add("open");
  });
  lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") lightbox.classList.remove("open");
  });

  // Frequency mode filters
  for (const btn of document.querySelectorAll("#freq-mode-filters .chip")) {
    btn.addEventListener("click", () => {
      state.freqMode = btn.dataset.fmode;
      for (const b of document.querySelectorAll("#freq-mode-filters .chip")) {
        b.classList.toggle("active", b === btn);
      }
      renderFrequencies();
    });
  }

  setRoute(routeFromPath(window.location.pathname), false);
  renderGallery();
  renderFrequencies();
  loadLatestRelease();
  loadOhfdStatus();
}

init();
