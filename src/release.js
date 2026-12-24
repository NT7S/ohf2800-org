/**
 * GitHub Releases lookup, asset categorization, and static fallback snapshot
 * for NT7S/open-hf-2800 downloads on ohf2800.org.
 */

export const FALLBACK_RELEASE = {
  tag_name: "v0.6.1-beta.5",
  name: "open-hf-2800 v0.6.1-beta.5",
  published_at: "2026-12-23T23:11:12Z",
  prerelease: true,
  html_url: "https://github.com/NT7S/open-hf-2800/releases/tag/v0.6.1-beta.5",
  assets: [
    { name: "open-hf-2800-0.6.1-beta.5-windows-x64-setup.exe", size: 13517986, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-windows-x64-setup.exe" },
    { name: "open-hf-2800-0.6.1-beta.5-windows-x64-portable.zip", size: 19640246, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-windows-x64-portable.zip" },
    { name: "open-hf-2800-0.6.1-beta.5-windows-x64-sdk.zip", size: 14229982, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-windows-x64-sdk.zip" },
    { name: "open-hf-2800-0.6.1-beta.5-linux-x86_64.deb", size: 14715568, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-linux-x86_64.deb" },
    { name: "Open-HF-2800-0.6.1-beta.5-x86_64.AppImage", size: 19823096, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/Open-HF-2800-0.6.1-beta.5-x86_64.AppImage" },
    { name: "open-hf-2800-0.6.1-beta.5-linux-x86_64.tar.gz", size: 20687520, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-linux-x86_64.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.5-linux-x86_64-sdk.tar.gz", size: 14179902, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-linux-x86_64-sdk.tar.gz" },
    { name: "open-hf-2800-0.6.1beta5-1-x86_64.pkg.tar.zst", size: 17405598, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1beta5-1-x86_64.pkg.tar.zst" },
    { name: "open-hf-2800-0.6.1-beta.5-linux-arm64.deb", size: 13906806, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-linux-arm64.deb" },
    { name: "open-hf-2800-0.6.1-beta.5-linux-arm64.tar.gz", size: 19918145, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-linux-arm64.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.5-linux-arm64-sdk.tar.gz", size: 13142851, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-linux-arm64-sdk.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.5-macos-arm64.dmg", size: 19389436, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-macos-arm64.dmg" },
    { name: "open-hf-2800-0.6.1-beta.5-macos-arm64.tar.gz", size: 16297639, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-macos-arm64.tar.gz" },
    { name: "open-hf-2800-0.6.1-beta.5-macos-arm64-sdk.tar.gz", size: 12212146, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/open-hf-2800-0.6.1-beta.5-macos-arm64-sdk.tar.gz" },
    { name: "SHA256SUMS.txt", size: 1570, browser_download_url: "https://github.com/NT7S/open-hf-2800/releases/download/v0.6.1-beta.5/SHA256SUMS.txt" },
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
