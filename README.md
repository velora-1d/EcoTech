<p align="center">
  <img src="docs/assets/velora-logo.jpg" alt="Velora ID" width="180" />
</p>

[Bahasa Indonesia](README.md) | [English](README.en.md)

# Velora EcoTech SmartWaste

## Ringkasan

Mendukung pengelolaan sampah, edukasi, dan program hadiah lingkungan.

Velora ID, Your Digital Solution Partner. Bandung, Indonesia.

## Fitur

- Beranda, panduan, dan informasi layanan

- Alur kamera/identifikasi sampah dengan integrasi AI

- Hadiah dan papan peringkat

- Pengaduan dan pengelolaan akun

## Tampilan aplikasi

Screenshot berikut berasal dari aplikasi berjalan dengan data demo lokal atau konten contoh bawaan repo. Gambar ini tidak membuktikan integrasi pembayaran, pesan, AI, atau layanan produksi telah diuji.

### Dashboard / beranda

![Velora EcoTech SmartWaste: Dashboard / beranda](docs/assets/overview.png)

### Fitur utama

![Velora EcoTech SmartWaste: Fitur utama](docs/assets/feature-main.png)

### Hasil / pengelolaan data

![Velora EcoTech SmartWaste: Hasil / pengelolaan data](docs/assets/feature-result.png)

[Catatan verifikasi](docs/VERIFICATION.md) · [Sumber aset](docs/ASSET-SOURCES.md)

## Tech stack

![Velora EcoTech SmartWaste: stack](docs/assets/stack-diagram.png)

| Komponen | Versi/rentang manifest |
|---|---|
| `next` | `^15.1.4` |
| `react` | `^19.0.0` |
| `typescript` | `^5.7.2` |
| `tailwindcss` | `^3.4.17` |
| `drizzle-orm` | `^0.45.2` |
| `pg` | `^8.13.1` |

## Persyaratan sistem

Gunakan Node.js dan package manager yang kompatibel dengan package.json serta lockfile. Lingkungan preview lokal memakai Node.js 26.15.0; kegagalan dependency tetap dicatat, bukan dianggap jaminan kompatibilitas.

- Database development/testing terpisah dan penyimpanan lokal; konfigurasi layanan eksternal hanya untuk fitur yang dipakai.

## Instalasi

```bash
npm ci
cp .env.example .env
```

## Environment

Tinjau seluruh .env.example sebelum menjalankan aplikasi. Jangan simpan kredensial di Git dan gunakan database pengujian khusus. Pengaturan utama mencakup:

- `DATABASE_URL`

- `SESSION_SECRET`

- `NEXT_PUBLIC_APP_URL`

- `AI_API_KEY`

- `R2_BUCKET_NAME`

Pengaturan storage, pesan, pembayaran, dan AI opsional tersedia pada template. Aktifkan hanya integrasi yang dibutuhkan deployment.

## Setup database

Siapkan database kosong yang terpisah. Tinjau migrasi, schema, dan seeder sebelum menjalankannya; buat baseline/backup agar perubahan demo dapat dipulihkan.

```bash
npm run db:migrate
```

Buat pengguna demo melalui alur pendaftaran/seeder/provisioning yang tersedia dan periksa perannya. Jangan memakai data produksi untuk screenshot atau menjalankan reset/fresh seeder pada database produksi berisi data.

## Menjalankan aplikasi

```bash
npm run dev
```

Gunakan alamat lokal yang dicetak server development. Login dengan akun yang dibuat di lingkungan uji untuk membuka halaman yang dilindungi.

## Testing dan verifikasi

```bash
npm run build
```

Perintah di atas adalah pemeriksaan yang tersedia, bukan klaim bahwa semuanya lulus. Gunakan database pengujian terisolasi. Hasil preview aktual, blocker runtime, dan pemeriksaan yang dijalankan pada sesi ini dicatat dalam dokumen verifikasi.

## Deployment

Build aplikasi dan gunakan adapter/konfigurasi deployment yang tersedia di repositori. Atur environment pada hosting, lindungi secret, aktifkan HTTPS, serta uji autentikasi, akses data, dan integrasi di staging sebelum produksi.

## Troubleshooting

- Driver database tidak ditemukan: cocokkan ekstensi/driver dengan konfigurasi koneksi dan lingkungan testing.

- Tabel/kolom tidak ditemukan: periksa kesesuaian migrasi dengan schema aktif pada database demo kosong.

- Login tampil tetapi dashboard gagal: periksa akun, peran, sesi, konfigurasi tenant, dan akses database.

- Gambar atau CSS tidak termuat: periksa build, public/storage, sumber aset, dan konektivitas CDN.

## Lisensi dan atribusi

[COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) memuat ketentuan komersial draft dengan status PENDING OWNER APPROVAL. Pertahankan lisensi open-source yang berlaku dan atribusi dalam [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Nama produk dan logo pihak ketiga tetap milik pemegangnya. Harga komersial dan persetujuan marketing masih tertunda; dokumentasi ini bukan sertifikasi hukum atau keamanan.

## Dukungan

Velora ID, Bandung, Indonesia.

- Website: https://ve-lora.my.id

- GitHub: https://github.com/velora-1d

- WhatsApp: https://wa.me/6285117776596

- Email: velora648@gmail.com
