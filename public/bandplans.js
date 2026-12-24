// Auto-generated from NT7S/open-hf-2800 profiles/*.toml
export const BANDPLANS = [
  {
    "id": "us-fcc",
    "name": "United States (FCC Part 97)",
    "authority": "FCC 47 CFR Part 97 & ARRL HF Band Plan",
    "summary": "US FCC Part 97 legal subbands (2.8 kHz max, 60m discrete channels, \u00a7 97.221 ACDS, \u00a7 97.119 10-min ID).",
    "wide_max_bw_hz": 2800,
    "calling": [
      {
        "band": "160m",
        "label": "160m",
        "dial_hz": 1845000,
        "mode": "wide",
        "note": "US 160m digital calling (above 1.840\u20131.843 FT8)"
      },
      {
        "band": "160m",
        "label": "160m N",
        "dial_hz": 1850000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 1.845 wide & 1.840 FT8)"
      },
      {
        "band": "80m",
        "label": "80m",
        "dial_hz": 3581000,
        "mode": "wide",
        "note": "US 80m NVIS calling (above JS8, below ACDS)"
      },
      {
        "band": "80m",
        "label": "80m N",
        "dial_hz": 3585000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 3.581 wide & 3.590 R1 ACDS)"
      },
      {
        "band": "60m",
        "label": "60m Ch1",
        "dial_hz": 5330500,
        "mode": "wide",
        "note": "US 2.8k"
      },
      {
        "band": "60m",
        "label": "60m Ch2",
        "dial_hz": 5346500,
        "mode": "wide",
        "note": "US 2.8k (quiet shared Narrow/OHFD)"
      },
      {
        "band": "60m",
        "label": "60m Ch3",
        "dial_hz": 5357000,
        "mode": "wide",
        "note": "US 2.8k"
      },
      {
        "band": "60m",
        "label": "60m Ch4",
        "dial_hz": 5371500,
        "mode": "wide",
        "note": "US 2.8k (quiet shared Narrow/OHFD)"
      },
      {
        "band": "60m",
        "label": "60m Ch5",
        "dial_hz": 5403500,
        "mode": "wide",
        "note": "US 2.8k"
      },
      {
        "band": "40m",
        "label": "40m",
        "dial_hz": 7088000,
        "mode": "wide",
        "note": "Primary US regional / NVIS calling"
      },
      {
        "band": "40m",
        "label": "40m N",
        "dial_hz": 7044000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 7.058/7.088 wide & 7.0475 FT4)"
      },
      {
        "band": "30m",
        "label": "30m N",
        "dial_hz": 10145000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of FT8/FT4/JS8/WSPR/PSK31)"
      },
      {
        "band": "20m",
        "label": "20m",
        "dial_hz": 14145000,
        "mode": "wide",
        "note": "Global 20m wide calling (QSY off-channel for long sessions)"
      },
      {
        "band": "20m",
        "label": "20m N",
        "dial_hz": 14085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 14.089 ACDS, clear of 14.145 wide)"
      },
      {
        "band": "17m",
        "label": "17m",
        "dial_hz": 18095000,
        "mode": "wide",
        "note": "US 17m calling (below 18.100 FT8 & 18.105\u201318.110 \u00a7 97.221 ACDS)"
      },
      {
        "band": "17m",
        "label": "17m N",
        "dial_hz": 18106200,
        "mode": "narrow",
        "note": "500 Hz + OHFD (global DX, clear of WSPR & 18.109 IBP)"
      },
      {
        "band": "15m",
        "label": "15m",
        "dial_hz": 21165000,
        "mode": "wide",
        "note": "Global 15m wide calling"
      },
      {
        "band": "15m",
        "label": "15m N",
        "dial_hz": 21085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 21.090 ACDS, clear of 21.165 wide)"
      },
      {
        "band": "12m",
        "label": "12m",
        "dial_hz": 24908000,
        "mode": "wide",
        "note": "US 12m calling (below 24.915 FT8 & 24.925\u201324.930 \u00a7 97.221 ACDS)"
      },
      {
        "band": "12m",
        "label": "12m N",
        "dial_hz": 24926000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (above WSPR/JS8, below 24.929 IBP)"
      },
      {
        "band": "10m",
        "label": "10m",
        "dial_hz": 28110000,
        "mode": "wide",
        "note": "Tech/Gen/Extra 10m calling"
      },
      {
        "band": "10m",
        "label": "10m N",
        "dial_hz": 28105000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 28.110 wide & 28.120 PSK31/ACDS)"
      },
      {
        "band": "6m",
        "label": "6m",
        "dial_hz": 50330000,
        "mode": "wide",
        "note": "US 6m digital calling (clear of FT8/FT4)"
      },
      {
        "band": "6m",
        "label": "6m N",
        "dial_hz": 50335000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 50.330 wide & FT8/FT4)"
      }
    ]
  },
  {
    "id": "uk-rsgb",
    "name": "United Kingdom (Ofcom / RSGB)",
    "authority": "Ofcom Amateur Radio Licence & RSGB 2026 Band Plan",
    "summary": "UK Ofcom licence + RSGB 2026 bandplan (2.7 kHz wide & 500/200 Hz narrow segments, UK 60m bandlets, 6m/4m, 15-min ID).",
    "wide_max_bw_hz": 2700,
    "calling": [
      {
        "band": "160m",
        "label": "160m Wide",
        "dial_hz": 1845000,
        "mode": "wide",
        "note": "RSGB 2.7k (above 1.840\u20131.843 FT8)"
      },
      {
        "band": "160m",
        "label": "160m N",
        "dial_hz": 1850000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 1.845 wide & 1.840 FT8)"
      },
      {
        "band": "80m",
        "label": "80m Wide",
        "dial_hz": 3635000,
        "mode": "wide",
        "note": "RSGB 2.7k (above 3.600\u20133.620 ACDS & 3.630 DV)"
      },
      {
        "band": "80m",
        "label": "80m N",
        "dial_hz": 3585000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 3.581 wide & 3.590 R1 ACDS)"
      },
      {
        "band": "60m",
        "label": "60m Wide",
        "dial_hz": 5367000,
        "mode": "wide",
        "note": "UK 5362\u20135374.5 (above WRC-15)"
      },
      {
        "band": "60m",
        "label": "60m US/UK",
        "dial_hz": 5403500,
        "mode": "wide",
        "note": "UK/US Ch5"
      },
      {
        "band": "60m",
        "label": "60m N",
        "dial_hz": 5354000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 5.357 wide/FT8)"
      },
      {
        "band": "40m",
        "label": "40m Wide",
        "dial_hz": 7058000,
        "mode": "wide",
        "note": "RSGB 2.7k digi"
      },
      {
        "band": "40m",
        "label": "40m N",
        "dial_hz": 7044000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 7.058/7.088 wide & 7.0475 FT4)"
      },
      {
        "band": "30m",
        "label": "30m N",
        "dial_hz": 10145000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of FT8/FT4/JS8/WSPR/PSK31)"
      },
      {
        "band": "20m",
        "label": "20m Wide",
        "dial_hz": 14145000,
        "mode": "wide",
        "note": "Global 20m wide calling"
      },
      {
        "band": "20m",
        "label": "20m N",
        "dial_hz": 14085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 14.089 ACDS, clear of 14.145 wide)"
      },
      {
        "band": "17m",
        "label": "17m Wide",
        "dial_hz": 18122000,
        "mode": "wide",
        "note": "RSGB 2.7k (above 18.111\u201318.120 ACDS)"
      },
      {
        "band": "17m",
        "label": "17m N",
        "dial_hz": 18106200,
        "mode": "narrow",
        "note": "500 Hz + OHFD (global DX, clear of WSPR & 18.109 IBP)"
      },
      {
        "band": "15m",
        "label": "15m Wide",
        "dial_hz": 21165000,
        "mode": "wide",
        "note": "Global 15m wide calling"
      },
      {
        "band": "15m",
        "label": "15m N",
        "dial_hz": 21085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 21.090 ACDS, clear of 21.165 wide)"
      },
      {
        "band": "12m",
        "label": "12m Wide",
        "dial_hz": 24942000,
        "mode": "wide",
        "note": "RSGB 2.7k (above 24.931\u201324.940 ACDS)"
      },
      {
        "band": "12m",
        "label": "12m N",
        "dial_hz": 24926000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (above WSPR/JS8, below 24.929 IBP)"
      },
      {
        "band": "10m",
        "label": "10m Wide",
        "dial_hz": 28322000,
        "mode": "wide",
        "note": "RSGB 2.7k (above 28.300\u201328.320 ACDS)"
      },
      {
        "band": "10m",
        "label": "10m N",
        "dial_hz": 28105000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 28.110 wide & 28.120 PSK31/ACDS)"
      },
      {
        "band": "6m",
        "label": "6m",
        "dial_hz": 50330000,
        "mode": "wide",
        "note": "6m MGM digital (clear of FT8/FT4)"
      },
      {
        "band": "6m",
        "label": "6m N",
        "dial_hz": 50335000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 50.330 wide & FT8/FT4)"
      },
      {
        "band": "4m",
        "label": "4m",
        "dial_hz": 70270000,
        "mode": "wide",
        "note": "UK 4m MGM CoA (clear of 70.154 FT8)"
      },
      {
        "band": "4m",
        "label": "4m N",
        "dial_hz": 70275000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 70.270 wide)"
      }
    ]
  },
  {
    "id": "iaru-r1",
    "name": "IARU Region 1 (Europe / Africa)",
    "authority": "IARU Region 1 HF Band Plan (check your national licence for legal overrides)",
    "summary": "General IARU Region 1 HF bandplan (2.7 kHz wide & 500 Hz narrow segments, WRC-15 60m, 10-min ID).",
    "wide_max_bw_hz": 2700,
    "calling": [
      {
        "band": "160m",
        "label": "160m Wide",
        "dial_hz": 1845000,
        "mode": "wide",
        "note": "R1 2.7k (above 1.840\u20131.843 FT8)"
      },
      {
        "band": "160m",
        "label": "160m N",
        "dial_hz": 1850000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 1.845 wide & 1.840 FT8)"
      },
      {
        "band": "80m",
        "label": "80m Wide",
        "dial_hz": 3635000,
        "mode": "wide",
        "note": "R1 2.7k (above 3.600\u20133.620 ACDS & 3.630 DV)"
      },
      {
        "band": "80m",
        "label": "80m N",
        "dial_hz": 3585000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 3.581 wide & 3.590 R1 ACDS)"
      },
      {
        "band": "60m",
        "label": "60m Wide",
        "dial_hz": 5357000,
        "mode": "wide",
        "note": "WRC-15 USB"
      },
      {
        "band": "60m",
        "label": "60m N",
        "dial_hz": 5354000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 5.357 wide/FT8)"
      },
      {
        "band": "40m",
        "label": "40m Wide",
        "dial_hz": 7058000,
        "mode": "wide",
        "note": "R1 2.7k digi"
      },
      {
        "band": "40m",
        "label": "40m N",
        "dial_hz": 7044000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 7.058/7.088 wide & 7.0475 FT4)"
      },
      {
        "band": "30m",
        "label": "30m N",
        "dial_hz": 10145000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of FT8/FT4/JS8/WSPR/PSK31)"
      },
      {
        "band": "20m",
        "label": "20m Wide",
        "dial_hz": 14145000,
        "mode": "wide",
        "note": "Global 20m wide calling"
      },
      {
        "band": "20m",
        "label": "20m N",
        "dial_hz": 14085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 14.089 ACDS, clear of 14.145 wide)"
      },
      {
        "band": "17m",
        "label": "17m Wide",
        "dial_hz": 18122000,
        "mode": "wide",
        "note": "R1 2.7k (above 18.111\u201318.120 ACDS)"
      },
      {
        "band": "17m",
        "label": "17m N",
        "dial_hz": 18106200,
        "mode": "narrow",
        "note": "500 Hz + OHFD (global DX, clear of WSPR & 18.109 IBP)"
      },
      {
        "band": "15m",
        "label": "15m Wide",
        "dial_hz": 21165000,
        "mode": "wide",
        "note": "Global 15m wide calling"
      },
      {
        "band": "15m",
        "label": "15m N",
        "dial_hz": 21085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 21.090 ACDS, clear of 21.165 wide)"
      },
      {
        "band": "12m",
        "label": "12m Wide",
        "dial_hz": 24942000,
        "mode": "wide",
        "note": "R1 2.7k (above 24.931\u201324.940 ACDS)"
      },
      {
        "band": "12m",
        "label": "12m N",
        "dial_hz": 24926000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (above WSPR/JS8, below 24.929 IBP)"
      },
      {
        "band": "10m",
        "label": "10m Wide",
        "dial_hz": 28322000,
        "mode": "wide",
        "note": "R1 2.7k (above 28.300\u201328.320 ACDS)"
      },
      {
        "band": "10m",
        "label": "10m N",
        "dial_hz": 28105000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 28.110 wide & 28.120 PSK31/ACDS)"
      },
      {
        "band": "6m",
        "label": "6m",
        "dial_hz": 50330000,
        "mode": "wide",
        "note": "6m digital calling (clear of FT8/FT4)"
      },
      {
        "band": "6m",
        "label": "6m N",
        "dial_hz": 50335000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 50.330 wide & FT8/FT4)"
      }
    ]
  },
  {
    "id": "iaru-r2",
    "name": "IARU Region 2 (Americas, Non-US)",
    "authority": "IARU Region 2 HF Band Plan (verify national regulations; US operators use us-fcc)",
    "summary": "General IARU Region 2 HF bandplan for Americas outside the US (WRC-15 60m, 2.7 kHz / 500 Hz advisory tiers).",
    "wide_max_bw_hz": 2700,
    "calling": [
      {
        "band": "160m",
        "label": "160m",
        "dial_hz": 1845000,
        "mode": "wide",
        "note": "R2 160m calling (above 1.840\u20131.843 FT8)"
      },
      {
        "band": "160m",
        "label": "160m N",
        "dial_hz": 1850000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 1.845 wide & 1.840 FT8)"
      },
      {
        "band": "80m",
        "label": "80m",
        "dial_hz": 3581000,
        "mode": "wide",
        "note": "R2 80m calling"
      },
      {
        "band": "80m",
        "label": "80m N",
        "dial_hz": 3585000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 3.581 wide & 3.590 R1 ACDS)"
      },
      {
        "band": "60m",
        "label": "60m",
        "dial_hz": 5357000,
        "mode": "wide",
        "note": "WRC-15 USB"
      },
      {
        "band": "60m",
        "label": "60m N",
        "dial_hz": 5354000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 5.357 wide/FT8)"
      },
      {
        "band": "40m",
        "label": "40m",
        "dial_hz": 7088000,
        "mode": "wide",
        "note": "R2 40m calling"
      },
      {
        "band": "40m",
        "label": "40m N",
        "dial_hz": 7044000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 7.058/7.088 wide & 7.0475 FT4)"
      },
      {
        "band": "30m",
        "label": "30m N",
        "dial_hz": 10145000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of FT8/FT4/JS8/WSPR/PSK31)"
      },
      {
        "band": "20m",
        "label": "20m",
        "dial_hz": 14145000,
        "mode": "wide",
        "note": "Global 20m wide calling"
      },
      {
        "band": "20m",
        "label": "20m N",
        "dial_hz": 14085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 14.089 ACDS, clear of 14.145 wide)"
      },
      {
        "band": "17m",
        "label": "17m",
        "dial_hz": 18095000,
        "mode": "wide",
        "note": "R2 17m calling (below 18.100 FT8 & 18.105\u201318.109 ACDS)"
      },
      {
        "band": "17m",
        "label": "17m N",
        "dial_hz": 18106200,
        "mode": "narrow",
        "note": "500 Hz + OHFD (global DX, clear of WSPR & 18.109 IBP)"
      },
      {
        "band": "15m",
        "label": "15m",
        "dial_hz": 21165000,
        "mode": "wide",
        "note": "Global 15m wide calling"
      },
      {
        "band": "15m",
        "label": "15m N",
        "dial_hz": 21085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 21.090 ACDS, clear of 21.165 wide)"
      },
      {
        "band": "12m",
        "label": "12m",
        "dial_hz": 24942000,
        "mode": "wide",
        "note": "R2 12m wide calling (all-modes above 24.931\u201324.940 ACDS, matches R1/RSGB/R3)"
      },
      {
        "band": "12m",
        "label": "12m N",
        "dial_hz": 24926000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (above WSPR/JS8, below 24.929 IBP)"
      },
      {
        "band": "10m",
        "label": "10m",
        "dial_hz": 28110000,
        "mode": "wide",
        "note": "R2 10m calling"
      },
      {
        "band": "10m",
        "label": "10m N",
        "dial_hz": 28105000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 28.110 wide & 28.120 PSK31/ACDS)"
      },
      {
        "band": "6m",
        "label": "6m",
        "dial_hz": 50330000,
        "mode": "wide",
        "note": "6m digital calling (clear of FT8/FT4)"
      },
      {
        "band": "6m",
        "label": "6m N",
        "dial_hz": 50335000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 50.330 wide & FT8/FT4)"
      }
    ]
  },
  {
    "id": "iaru-r3",
    "name": "IARU Region 3 (Asia-Pacific)",
    "authority": "IARU Region 3 HF Band Plan (verify national regulations)",
    "summary": "General IARU Region 3 HF bandplan (Asia-Pacific, 2.7 kHz wide & 500 Hz narrow tiers, WRC-15 60m).",
    "wide_max_bw_hz": 2700,
    "calling": [
      {
        "band": "160m",
        "label": "160m",
        "dial_hz": 1845000,
        "mode": "wide",
        "note": "R3 160m calling (above 1.840\u20131.843 FT8)"
      },
      {
        "band": "160m",
        "label": "160m N",
        "dial_hz": 1850000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 1.845 wide & 1.840 FT8)"
      },
      {
        "band": "80m",
        "label": "80m Wide",
        "dial_hz": 3635000,
        "mode": "wide",
        "note": "R3/R1 2.7k"
      },
      {
        "band": "80m",
        "label": "80m N",
        "dial_hz": 3585000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 3.581 wide & 3.590 R1 ACDS)"
      },
      {
        "band": "60m",
        "label": "60m",
        "dial_hz": 5357000,
        "mode": "wide",
        "note": "WRC-15 USB"
      },
      {
        "band": "60m",
        "label": "60m N",
        "dial_hz": 5354000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 5.357 wide/FT8)"
      },
      {
        "band": "40m",
        "label": "40m Wide",
        "dial_hz": 7058000,
        "mode": "wide",
        "note": "R3 2.7k"
      },
      {
        "band": "40m",
        "label": "40m N",
        "dial_hz": 7044000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 7.058/7.088 wide & 7.0475 FT4)"
      },
      {
        "band": "30m",
        "label": "30m N",
        "dial_hz": 10145000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of FT8/FT4/JS8/WSPR/PSK31)"
      },
      {
        "band": "20m",
        "label": "20m Wide",
        "dial_hz": 14145000,
        "mode": "wide",
        "note": "Global 20m wide calling"
      },
      {
        "band": "20m",
        "label": "20m N",
        "dial_hz": 14085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 14.089 ACDS, clear of 14.145 wide)"
      },
      {
        "band": "17m",
        "label": "17m Wide",
        "dial_hz": 18122000,
        "mode": "wide",
        "note": "R3/R1 2.7k"
      },
      {
        "band": "17m",
        "label": "17m N",
        "dial_hz": 18106200,
        "mode": "narrow",
        "note": "500 Hz + OHFD (global DX, clear of WSPR & 18.109 IBP)"
      },
      {
        "band": "15m",
        "label": "15m Wide",
        "dial_hz": 21165000,
        "mode": "wide",
        "note": "Global 15m wide calling"
      },
      {
        "band": "15m",
        "label": "15m N",
        "dial_hz": 21085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 21.090 ACDS, clear of 21.165 wide)"
      },
      {
        "band": "12m",
        "label": "12m Wide",
        "dial_hz": 24942000,
        "mode": "wide",
        "note": "R3/R1 2.7k"
      },
      {
        "band": "12m",
        "label": "12m N",
        "dial_hz": 24926000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (above WSPR/JS8, below 24.929 IBP)"
      },
      {
        "band": "10m",
        "label": "10m Wide",
        "dial_hz": 28322000,
        "mode": "wide",
        "note": "R3/R1 2.7k"
      },
      {
        "band": "10m",
        "label": "10m N",
        "dial_hz": 28105000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 28.110 wide & 28.120 PSK31/ACDS)"
      },
      {
        "band": "6m",
        "label": "6m",
        "dial_hz": 50330000,
        "mode": "wide",
        "note": "6m digital calling (clear of FT8/FT4)"
      },
      {
        "band": "6m",
        "label": "6m N",
        "dial_hz": 50335000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 50.330 wide & FT8/FT4)"
      }
    ]
  },
  {
    "id": "unrestricted",
    "name": "Unrestricted (Operator Responsibility)",
    "authority": "Operator Responsibility \u2014 no regional subband TX locks; IBP beacon advisories only",
    "summary": "No statutory subband blocks; keeps NCDXF/IARU beacon keep-out warnings and editable global calling presets.",
    "wide_max_bw_hz": 2800,
    "calling": [
      {
        "band": "160m",
        "label": "160m",
        "dial_hz": 1845000,
        "mode": "wide",
        "note": "Above 1.840\u20131.843 FT8"
      },
      {
        "band": "160m",
        "label": "160m N",
        "dial_hz": 1850000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 1.845 wide & 1.840 FT8)"
      },
      {
        "band": "80m",
        "label": "80m (3.581)",
        "dial_hz": 3581000,
        "mode": "wide",
        "note": "R2 / Narrow global"
      },
      {
        "band": "80m",
        "label": "80m (3.635)",
        "dial_hz": 3635000,
        "mode": "wide",
        "note": "R1/R3 wide"
      },
      {
        "band": "80m",
        "label": "80m N",
        "dial_hz": 3585000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 3.581 wide & 3.590 R1 ACDS)"
      },
      {
        "band": "60m",
        "label": "60m",
        "dial_hz": 5357000,
        "mode": "wide",
        "note": "WRC-15 / US Ch3"
      },
      {
        "band": "60m",
        "label": "60m N",
        "dial_hz": 5354000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 5.357 wide/FT8)"
      },
      {
        "band": "40m",
        "label": "40m (7.058)",
        "dial_hz": 7058000,
        "mode": "wide",
        "note": "R1/R3 wide"
      },
      {
        "band": "40m",
        "label": "40m (7.088)",
        "dial_hz": 7088000,
        "mode": "wide",
        "note": "R2 wide"
      },
      {
        "band": "40m",
        "label": "40m N",
        "dial_hz": 7044000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 7.058/7.088 wide & 7.0475 FT4)"
      },
      {
        "band": "30m",
        "label": "30m N",
        "dial_hz": 10145000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of FT8/FT4/JS8/WSPR/PSK31)"
      },
      {
        "band": "20m",
        "label": "20m",
        "dial_hz": 14145000,
        "mode": "wide",
        "note": "Global 20m wide calling"
      },
      {
        "band": "20m",
        "label": "20m N",
        "dial_hz": 14085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 14.089 ACDS, clear of 14.145 wide)"
      },
      {
        "band": "17m",
        "label": "17m",
        "dial_hz": 18095000,
        "mode": "wide",
        "note": "Below 18.100 FT8 & 18.105 ACDS"
      },
      {
        "band": "17m",
        "label": "17m N",
        "dial_hz": 18106200,
        "mode": "narrow",
        "note": "500 Hz + OHFD (global DX, clear of WSPR & 18.109 IBP)"
      },
      {
        "band": "15m",
        "label": "15m",
        "dial_hz": 21165000,
        "mode": "wide",
        "note": "Global 15m wide calling"
      },
      {
        "band": "15m",
        "label": "15m N",
        "dial_hz": 21085000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (below 21.090 ACDS, clear of 21.165 wide)"
      },
      {
        "band": "12m",
        "label": "12m",
        "dial_hz": 24908000,
        "mode": "wide",
        "note": "Below 24.915 FT8 & 24.925 ACDS"
      },
      {
        "band": "12m",
        "label": "12m N",
        "dial_hz": 24926000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (above WSPR/JS8, below 24.929 IBP)"
      },
      {
        "band": "10m",
        "label": "10m",
        "dial_hz": 28110000,
        "mode": "wide",
        "note": ""
      },
      {
        "band": "10m",
        "label": "10m N",
        "dial_hz": 28105000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 28.110 wide & 28.120 PSK31/ACDS)"
      },
      {
        "band": "6m",
        "label": "6m",
        "dial_hz": 50330000,
        "mode": "wide",
        "note": "6m digital calling"
      },
      {
        "band": "6m",
        "label": "6m N",
        "dial_hz": 50335000,
        "mode": "narrow",
        "note": "500 Hz + OHFD (clear of 50.330 wide & FT8/FT4)"
      }
    ]
  }
];
