/**
 * GitHub Releases lookup, asset categorization, and static fallback snapshot
 * for NT7S/open-hf-2800 downloads on ohf2800.org.
 */

export const FALLBACK_RELEASE = {
  tag_name: "v0.6.1-beta.6",
  name: "open-hf-2800 v0.6.1-beta.6",
  published_at: "2026-12-24T06:08:32Z",
  prerelease: true,
  html_url: "https://github.com/NT7S/open-hf-2800/releases/tag/v0.6.1-beta.6",
  assets: [
    { name: "open-hf-2800-0.6.1-beta.6-windows-x64-setup.exe", size: 13572510, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-windows-x64-setup.exe" },
    { name: "open-hf-2800-0.6.1-beta.6-windows-x64-portable.zip", size: 19714177, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-windows-x64-portable.zip" },
    { name: "open-hf-2800-0.6.1-beta.6-windows-x64-sdk.zip", size: 14230780, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-windows-x64-sdk.zip" },
    { name: "open-hf-2800-0.6.1-beta.6-linux-x86_64.deb", size: 14778452, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-linux-x86_64.deb" },
    { name: "Open-HF-2800-0.6.1-beta.6-x86_64.AppImage", size: 19900920, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/Open-HF-2800-0.6.1-beta.6-x86_64.AppImage" },
    { name: "open-hf-2800-0.6.1-beta.6-linux-x86_64.tar.gz", size: 20774489, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-linux-x86_64.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.6-linux-x86_64-sdk.tar.gz", size: 14179430, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-linux-x86_64-sdk.tar.gz" },
    { name: "open-hf-2800-0.6.1beta6-1-x86_64.pkg.tar.zst", size: 17496110, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1beta6-1-x86_64.pkg.tar.zst" },
    { name: "open-hf-2800-0.6.1-beta.6-linux-arm64.deb", size: 13965042, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-linux-arm64.deb" },
    { name: "open-hf-2800-0.6.1-beta.6-linux-arm64.tar.gz", size: 20007496, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-linux-arm64.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.6-linux-arm64-sdk.tar.gz", size: 13143149, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-linux-arm64-sdk.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.6-macos-arm64.dmg", size: 19486259, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-macos-arm64.dmg" },
    { name: "open-hf-2800-0.6.1-beta.6-macos-arm64.tar.gz", size: 16387352, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-macos-arm64.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.6-macos-arm64-sdk.tar.gz", size: 12211858, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/open-hf-2800-0.6.1-beta.6-macos-arm64-sdk.tar.gz" },
    { name: "SHA256SUMS.txt", size: 1570, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.6/SHA256SUMS.txt" },
  ],
};

/**
 * Pick the newest public release (ignoring drafts and internal preview-* builds).
 */
export function selectLatestPublicRelease(releases) {
  if (!Array.isArray(releases)) return null;
  for (const r of releases) {
    if (!r || r.draft) continue;
    const tag = String(r.tag_name || "");
    if (!tag || tag.startsWith("preview-")) continue;
    return r;
  }
  return null;
}

function packAsset(a) {
  return {
    name: a.name,
    size: Number(a.size) || 0,
    url: a.browser_download_url || a.url,
  };
}

/**
 * Organize raw GitHub release assets into structured platform groups for the UI.
 */
export function formatReleasePayload(rel, source = "github") {
  const assets = Array.isArray(rel?.assets) ? rel.assets : [];
  const find = (re) => {
    const m = assets.find((a) => re.test(a.name || ""));
    return m ? packAsset(m) : null;
  };

  const windows = [
    { label: "Windows x64 Installer (.exe)", recommended: true, asset: find(/windows-x64-setup\.exe$/i) },
    { label: "Windows x64 Portable (.zip)", recommended: false, asset: find(/windows-x64-portable\.zip$/i) },
  ].filter((x) => x.asset);

  const linuxDeb = [
    { label: "Debian / Ubuntu x86_64 (.deb)", recommended: true, asset: find(/linux-x86_64\.deb$/i) },
    { label: "Portable AppImage (x86_64)", recommended: false, asset: find(/x86_64\.AppImage$/i) },
    { label: "Linux x86_64 Tarball (.tar.gz)", recommended: false, asset: find(/linux-x86_64\.tar\.gz$/i) },
  ].filter((x) => x.asset);

  const arch = [
    { label: "Arch / Omarchy x86_64 (.pkg.tar.zst)", recommended: true, asset: find(/\.pkg\.tar\.zst$/i) },
  ].filter((x) => x.asset);

  const linuxArm64 = [
    { label: "Raspberry Pi / ARM64 (.deb)", recommended: true, asset: find(/linux-arm64\.deb$/i) },
    { label: "Linux ARM64 Tarball (.tar.gz)", recommended: false, asset: find(/linux-arm64\.tar\.gz$/i) },
  ].filter((x) => x.asset);

  const macos = [
    { label: "macOS Apple Silicon (.dmg)", recommended: true, asset: find(/macos-arm64\.dmg$/i) },
    { label: "macOS Apple Silicon (.tar.gz)", recommended: false, asset: find(/macos-arm64\.tar\.gz$/i) },
  ].filter((x) => x.asset);

  const sdks = [
    { label: "Linux x86_64 C SDK (.tar.gz)", asset: find(/linux-x86_64-sdk\.tar\.gz$/i) },
    { label: "Linux ARM64 C SDK (.tar.gz)", asset: find(/linux-arm64-sdk\.tar\.gz$/i) },
    { label: "macOS ARM64 C SDK (.tar.gz)", asset: find(/macos-arm64-sdk\.tar\.gz$/i) },
    { label: "Windows x64 C SDK (.zip)", asset: find(/windows-x64-sdk\.zip$/i) },
  ].filter((x) => x.asset);

  const sha256 = find(/^SHA256SUMS\.txt$/);

  return {
    ok: true,
    source,
    tag: rel.tag_name,
    name: rel.name || `open-hf-2800 ${rel.tag_name}`,
    published_at: rel.published_at || null,
    prerelease: Boolean(rel.prerelease),
    url: rel.html_url || `https://github.com/NT7S/open-hf-2800/releases/tag/${rel.tag_name}`,
    platforms: {
      windows,
      linux_x86_64: linuxDeb,
      arch,
      linux_arm64: linuxArm64,
      macos,
    },
    sdks,
    sha256,
  };
}
