<p align="center">
  <img src="docs/assets/velora-logo.jpg" alt="Velora ID" width="180" />
</p>

# Velora EcoTech SmartWaste

**Eco Tech** adalah platform manajemen daur ulang sampah pintar berbasis web yang memanfaatkan **Vision AI** untuk memverifikasi dan mengklasifikasikan sampah secara real-time. Masyarakat dapat menyetor sampah terpilah untuk memperoleh poin reward yang dapat ditukarkan dengan hadiah menarik, melaporkan pengaduan lingkungan, serta bersaing di papan peringkat individu dan kewilayahan.

Dikembangkan dan dikemas secara komersial oleh **Velora ID** (*Your Digital Solution Partner*).

---

## Preview aplikasi dan stack

Tampilan `/login` diambil dari aplikasi lokal pada 13 Desember 2026, tanpa login atau data operasional. Integrasi eksternal dan alur setelah login belum diuji pada preview ini.

![Preview Velora EcoTech SmartWaste](docs/assets/ui-preview.png)

### Stack diagram

![Stack Velora EcoTech SmartWaste](docs/assets/stack-diagram.png)

Diagram menunjukkan dependensi yang dideklarasikan di `package.json`. Garis putus-putus menunjukkan hubungan dependensi, bukan bukti panggilan runtime atau deployment.

| Komponen | Versi/rentang pada manifest |
|---|---|
| React | `^19.0.0` |
| Next.js | `^15.1.4` |
| Drizzle ORM | `^0.45.2` |
| Tailwind CSS | `^3.4.17` |
| TypeScript | `^5.7.2` |

Lihat [hasil verifikasi preview](docs/VERIFICATION.md) dan [sumber aset diagram](docs/ASSET-SOURCES.md). Folder paket ini bernama `Velora-EcoTech-SmartWaste`; nama remote GitHub pada panduan clone mengikuti repositori asal.

## Fitur Utama

1. **Pemindaian Kamera AI Cerdas (Vision AI Scanner)**
   - Deteksi dan klasifikasi sampah otomatis (Organik, Plastik, Kertas, Metal, Kain, atau kategori aktif di database) melalui kamera perangkat.
   - Filter anti-kecurangan pada prompt AI untuk menolak gambar non-sampah (wajah manusia, hewan, barang utuh, atau bidang kosong).
   - Validasi format gambar (JPEG/PNG/WebP), batas ukuran, dan skema respons AI di server.

2. **Papan Peringkat Individu (Eco Hero) & Kewilayahan (Eco Region)**
   - Papan peringkat 10 besar pengguna teraktif dengan penyamaran nama untuk privasi.
   - Peringkat daerah bertingkat: Provinsi, Kabupaten/Kota, Kecamatan, Desa/Kelurahan, hingga Dusun/RT/RW.

3. **Pengaduan Lingkungan Terintegrasi**
   - Pelaporan tumpukan sampah liar atau pencemaran dilengkapi lokasi dan unggahan foto bukti ke Cloudflare R2 / S3-compatible storage.
   - Pelacakan status penanganan (`pending`, `investigating`, `resolved`, `rejected`) beserta catatan admin.

4. **Katalog Hadiah & Voucher (Rewards)**
   - Penukaran poin dengan voucher/barang/bibit pohon secara atomik (transaksi database dengan proteksi stok dan saldo).
   - Pembuatan kode voucher unik acak (`ECO-XXXXXXXX`) untuk diverifikasi oleh administrator.

5. **Portal Administrator (`/admin` & `/admin/login`)**
   - Verifikasi setoran sampah, klaim voucher, manajemen panduan & poin kategori sampah, manajemen reward CRUD, moderasi/blokir pengguna, dan tindak lanjut pengaduan.
   - Laporan eksekutif dengan ekspor ke Excel (`.xls`), Word (`.doc`), dan cetak PDF.
   - Mode simulasi pengguna ("Lihat Web sebagai User") khusus admin.

---

## Tech Stack (Berdasarkan `package.json`)

- **Framework:** Next.js `^15.1.4` (App Router, Server Actions, Standalone Output)
- **UI & Styling:** React `^19.0.0`, Tailwind CSS `^3.4.17`
- **Bahasa:** TypeScript `^5.7.2`
- **Database & ORM:** PostgreSQL (`pg ^8.13.1`) & Drizzle ORM (`drizzle-orm ^0.45.2`, `drizzle-kit ^0.31.10`)
- **Autentikasi & Sesi:** Custom HMAC-SHA256 signed HTTP-only cookie (`lib/session.ts`) & `crypto.scryptSync` password hashing (`lib/password.ts`)
- **Validasi:** Zod `^3.24.1`
- **Object Storage:** `@aws-sdk/client-s3 ^3.1076.0` (Cloudflare R2 / S3-compatible)
- **Vision AI:** OpenAI-compatible Chat Completions Vision API

---

## System Requirements

- **Node.js:** v20 LTS atau v22+ (diuji pada Node.js v22/v26)
- **npm:** v10+
- **Database:** PostgreSQL 14+ (lokal atau Neon / managed PostgreSQL)
- **Opsional (untuk fitur penuh):**
  - API Key OpenAI-compatible Vision API (untuk pemindai sampah AI)
  - Bucket Cloudflare R2 atau S3-compatible storage (untuk unggah foto pengaduan)

---

## Instalasi & Konfigurasi Lokal

1. **Instalasi Dependensi:**
   ```bash
   npm ci
   ```

2. **Konfigurasi Environment Variable:**
   Salin `.env.example` menjadi `.env` dan isi nilai yang diperlukan:
   ```bash
   cp .env.example .env
   ```
   Variabel penting:
   - `DATABASE_URL`: Connection string PostgreSQL.
   - `SESSION_SECRET`: String acak minimal 32 karakter (wajib di production).
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD`: Kredensial admin berbasis environment (opsional; jika `ADMIN_PASSWORD` dikosongkan, login env-admin dinonaktifkan dan hanya admin dari database yang berlaku).
   - `AI_API_KEY`, `AI_API_BASE`, `AI_MODEL`: Konfigurasi Vision AI.
   - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_REGION`, `R2_ENDPOINT`, `R2_PUBLIC_URL`: Konfigurasi S3/R2 untuk unggah gambar pengaduan.

3. **Sinkronisasi Schema Database:**
   ```bash
   npx drizzle-kit push
   ```
   > Catatan: Aplikasi juga otomatis mengisi seed awal `rewards` dan `trash_guides` apabila tabel masih kosong saat halaman diakses.

4. **Menjalankan Aplikasi:**
   - Mode development:
     ```bash
     npm run dev
     ```
   - Mode production:
     ```bash
     npm run build
     npm run start
     ```
   Aplikasi dapat diakses di `http://localhost:3000`.

---

## Quality Assurance & Verification

Perintah verifikasi yang tersedia:
- **Type-check:** `npx tsc --noEmit`
- **Lint:** `npx next lint`
- **Production Build:** `npm run build`

---

## Deployment Guide

1. Pastikan seluruh environment variable production (`DATABASE_URL`, `SESSION_SECRET`, `AI_*`, `R2_*`, dan `ADMIN_PASSWORD` jika digunakan) sudah terpasang dengan aman.
2. Untuk deployment container, tersedia `Dockerfile` multi-stage berbasis `node:22-alpine` dengan `output: "standalone"` di `next.config.ts`.
3. Jalankan `npx drizzle-kit push` terhadap database production sebelum melayani trafik.

---

## Troubleshooting

- **"Database belum tersambung"**: Periksa `DATABASE_URL` di `.env` dan pastikan server PostgreSQL aktif serta dapat diakses.
- **"SESSION_SECRET environment variable must be configured"**: Pastikan `SESSION_SECRET` diisi dengan string acak unik di production (bukan nilai placeholder).
- **"API Key AI belum dikonfigurasi"**: Isi `AI_API_KEY` dengan kunci API Vision yang valid.
- **"Penyimpanan objek (R2/S3) belum dikonfigurasi"**: Lengkapi seluruh variabel `R2_*` sebelum mengunggah foto pengaduan.

---

## Lisensi

Produk ini didistribusikan di bawah lisensi komersial Velora ID. Lihat [COMMERCIAL-LICENSE.md](./COMMERCIAL-LICENSE.md) untuk ketentuan penggunaan dan [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md) untuk daftar lisensi library pihak ketiga.

---

## Dukungan & Kontak Velora ID

- **Brand:** Velora ID - *Your Digital Solution Partner*
- **Website:** [https://ve-lora.my.id](https://ve-lora.my.id)
- **GitHub:** [velora-1d](https://github.com/velora-1d)
- **WhatsApp:** 085117776596
- **Email:** velora648@gmail.com
- **Domisili:** Bandung, Indonesia
