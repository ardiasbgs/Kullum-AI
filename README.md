# Kullum AI

Website orisinal berpola setara kreatorlab.id (analisis di ANALISIS.md), tanpa
menyalin kode, teks, atau aset mereka. Logo ikon pusaran biru transparan ada di
`assets/logo-icon.png` (background hitam dihapus, bersih di latar terang/gelap).

## Menjalankan
Buka `index.html` di browser, atau jalankan server statis:
`python3 -m http.server 8000` lalu buka http://localhost:8000

## Halaman
Beranda, Galeri Gaya (cari/filter/detail), Harga (checkout demo), FAQ, Masuk
(demo email tanpa kata sandi), Dashboard, Kelas (progres tersimpan), Studio
(pratinjau animasi kanvas + rekam WebM sungguhan di browser), Racik Prompt
(prompt siap salin), Kalender Konten, Tokoh Tetap, Showcase, Unduhan, Bantuan,
Lisensi, Privasi.

## Jujur soal demo
Berfungsi nyata di sisi klien: semua navigasi, pencarian gaya, peracik prompt,
studio kanvas + rekaman WebM, penyimpanan lokal (kalender/tokoh/showcase/progres
kelas), unduhan berkas contoh. Demo: pembayaran, kode email masuk, pengiriman
pesan bantuan, dan render video AI sungguhan — itu butuh backend dan akun
layanan pihak ketiga milik pemilik.

First paint aman: tanpa font/CDN eksternal, splash inline, penyimpanan lokal
dibungkus try/catch.
