# ohf2800.org — Official Project Site for `open-hf-2800`

Cloudflare Worker + Static Assets site for **[open-hf-2800](https://github.com/NT7S/open-hf-2800)** at **[https://ohf2800.org](https://ohf2800.org)**.

## Features
- **Overview (`/`):** Engineering highlights, interactive WebP GUI/TUI screenshot gallery, architectural feature comparison matrix, ecosystem overview, and beta community links.
- **Auto-Updating Downloads (`/download`):** Edge-cached `/api/latest-release` backed by the GitHub Releases API (with a baked-in fallback snapshot) that auto-detects the visitor's OS and renders direct download buttons for Windows x64, Debian/Ubuntu, Arch/Omarchy, Raspberry Pi ARM64, macOS Apple Silicon, C ABI SDKs, and `SHA256SUMS.txt`.
- **Regional Bandplan Explorer (`/frequencies`):** Interactive calling-frequency tables generated directly from `open-hf-2800/profiles/*.toml` (`us-fcc`, `uk-rsgb`, `iaru-r1/r2/r3`, `unrestricted`).
- **Open Specification & Compliance (`/specs`):** Public 47 CFR § 97.309(a)(4) specification index (`OHF-001`..`OHF-004`), IC-7300 / IC-705 bench spectrum results, and C ABI SDK guide.
- **Interactive Browser DSP Sandbox (`/sandbox/`):** Live Web Audio `UW-SC-FDE` vs. `W-OFDM` PA/multipath/QRN simulator.
- **Docs Hub (`/docs`):** Curated links to operator guides, hardware projects, and beta diagnostics reporting.

## Testing Locally
```bash
npm run check
npm test
```
