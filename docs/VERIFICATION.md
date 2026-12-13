# Preview verification — Velora-EcoTech-SmartWaste

Date: 2026-12-14. Status: **CAPTURED**. Source revision: `49f03e736c1a3470c55d5e0459c15030e52cf7b3`.

## Bahasa Indonesia

Preview ini diambil dari aplikasi lokal melalui browser. Logo README menggunakan file pemilik yang disalin identik. Screenshot login lama tetap menjadi bukti historis dan tidak dihitung sebagai preview utama. Pengujian ini tidak memperbarui status QA/legal seluruh produk.

## English

These previews were captured from the running local application. README logos retain the owner-provided bytes. The previous login screenshot is historical evidence and is not counted as a main-feature preview. This work does not revalidate the full product QA or legal status.

## Screens / Tampilan

| Route | Screenshot | HTTP | Dimensions |
|---|---|---|---|
| `/` | [PNG](assets/overview.png) | 200 | 1600×1000 |
| `/rewards` | [PNG](assets/feature-main.png) | 200 | 1600×1000 |
| `/leaderboard` | [PNG](assets/feature-result.png) | 200 | 1600×1000 |

## Evidence and limitations / Bukti dan batas pengujian

- Eight synthetic users/disposals and three demo rewards were provisioned. Concurrent guide initialization now tolerates unique conflicts. TypeScript check: exit 0. Public-page concurrency smoke test used six requests after a server restart against an empty guide table; all six requests returned HTTP 200 and the final guide count was five. AI camera recognition and reward redemption were not tested.

Checksums, viewport and source revision: [preview-verification.json](preview-verification.json). No passwords, session cookies or database credentials are included.
No push, deployment, ZIP regeneration or owner license/pricing approval was performed.
