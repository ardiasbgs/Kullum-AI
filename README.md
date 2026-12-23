# Kullum AI

Website React untuk mengubah ide menjadi naskah, storyboard, caption, dan kalender konten dalam satu workspace. Implementasi ini orisinal dan tidak menyalin teks atau aset kreatorlab.id.

## Teknologi

- React 18 dan React Router 7
- Vite 8
- Node.js built-in HTTP server untuk adapter integrasi
- CSS responsif tanpa framework UI

## Menjalankan proyek

```bash
npm install
npm run dev
```

Untuk menjalankan React dan API secara bersamaan:

```bash
cp .env.example .env
npm run server
npm run dev
```

API default berada di `http://127.0.0.1:8787`; port dapat diubah melalui `KULLUM_API_PORT`. Vite meneruskan `/api` ke API tersebut melalui `API_PROXY_TARGET`.

## Halaman

- `/` — Beranda, fitur, alur kerja, contoh gaya, dan FAQ
- `/tools` — Modul Film Cerita, Motion, 3D, Affiliate, Editor, Klip, Lirik, dan Tokoh
- `/gaya` — Galeri dengan pencarian, filter, dan detail template
- `/studio` — Konsep, input media, pratinjau, kalender, ekspor, dan simpan lokal
- `/pricing` — Paket, periode, dan checkout provider ketika dikonfigurasi
- `/kelas` — Modul belajar dan progress lokal
- `/member` — Magic link melalui backend serta dashboard demo
- `/bantuan` — FAQ dan formulir dukungan melalui webhook
- `/legal` — Draft ketentuan, privasi, refund, dan lisensi

## Konfigurasi integrasi

Salin `.env.example` menjadi `.env` dan isi hanya pada server. Jangan gunakan variabel `VITE_` untuk token atau rahasia.

| Integrasi | Variabel | Endpoint API |
|---|---|---|
| Magic link auth | `AUTH_PROVIDER_URL`, `AUTH_API_KEY` | `POST /api/auth/magic-link` |
| Engine AI | `AI_PROVIDER_URL`, `AI_API_KEY`, `AI_MODEL` | `POST /api/ai/jobs` |
| Storage media | `STORAGE_PROVIDER_URL`, `STORAGE_API_KEY` | `POST /api/media/presign` |
| Pembayaran | `PAYMENT_PROVIDER_URL`, `PAYMENT_API_KEY` | `POST /api/payments/checkout` |
| Webhook pembayaran | `PAYMENT_WEBHOOK_SECRET`, opsional `PAYMENT_WEBHOOK_FORWARD_URL` | `POST /api/webhooks/payments` |
| Galeri remote | `GALLERY_PROVIDER_URL`, `GALLERY_API_KEY` | `GET /api/gallery` |
| Dukungan | `SUPPORT_WEBHOOK_URL`, `SUPPORT_WHATSAPP_URL` | `POST /api/support` |
| Video kelas | `LESSON_VIDEO_BASE_URL` | dibaca melalui `/api/config` |

Provider harus menerima request JSON dengan `Authorization: Bearer <key>` di server. Endpoint provider yang didukung adalah `/magic-link`, `/jobs`, `/presign`, `/gallery`, dan `/checkout` pada base URL masing-masing.

## Keamanan

- Token dan secret hanya dibaca di `server/`, tidak pernah dikirim ke React.
- `/api/config` hanya mengembalikan status boolean dan URL publik.
- CORS dibatasi oleh `APP_ORIGIN`; server API hanya listen di `127.0.0.1`.
- Body JSON dibatasi, input divalidasi, dan rate limit diterapkan per IP dan endpoint.
- Provider dan webhook mewajibkan HTTPS kecuali loopback untuk development.
- Webhook payment diverifikasi dengan HMAC SHA-256 dan `timingSafeEqual`.
- Request provider menggunakan timeout 10 detik dan respons dibatasi ukurannya.

## Verifikasi

```bash
npm test
npm run build
npm audit
```

Konsep lokal tetap berfungsi ketika integrasi belum dikonfigurasi. Render video AI, autentikasi cloud, storage, dan pembayaran baru aktif setelah adapter backend diisi dengan kredensial yang valid.
