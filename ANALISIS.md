# Analisis kreatorlab.id (23 Desember 2026)

Sumber yang diperiksa: beranda https://kreatorlab.id/, galeri https://kreatorlab.id/gaya/,
serta halaman publik member /lisensi dan /privasi yang terindeks. Halaman masuk member
(member.kreatorlab.id/masuk) menolak akses baca otomatis (403), jadi isi dashboard
dipetakan dari penjelasan publik di beranda, bukan dari dalam akun member.

## Pola produk
- Produk: paket skill/panduan membuat video animasi lewat chat AI (Claude), sekali bayar.
- Janji utama: video animasi tanpa mengedit, bisa dari HP, diajari dari nol.
- Dua paket: Basic Rp159.000 dan Plus Rp199.000 (sekali bayar), pembayaran QRIS/e-wallet/transfer/kartu.
- Setelah bayar: masuk dashboard member memakai email checkout (Google/kode email, tanpa kata sandi).

## Peta halaman publik
1. Beranda (satu halaman panjang): hero + bukti sosial, cara kerja 3 langkah,
   perbandingan AI polos vs AI+skill, katalog jenis video (film cerita, penjelasan,
   animasi 3D, video jualan, edit rekaman, klip video panjang), sorotan film 3D,
   jalur HP vs laptop, fitur baru, pratinjau dashboard member, langkah setelah bayar,
   rincian biaya (paket + akun AI terpisah), cuplikan galeri gaya, tabel harga
   Basic vs Plus, FAQ berkelompok, footer.
2. Galeri gaya (/gaya/): daftar 125 gaya video berkelompok kategori; cuplikan publik,
   prompt dan video penuh khusus member.
3. Masuk member (member.kreatorlab.id/masuk): login email tanpa kata sandi.
4. Dashboard member (dari deskripsi publik): halaman Gaya (contoh + tombol pakai),
   Kelas video (26 video), Studio Render (render MP4 di browser), Racik
   (peracik pesan/prompt), Kalender konten, Tokoh tetap, Showcase karya,
   unduhan skill, halaman Bantuan.
5. Lisensi pembeli (/lisensi) dan Kebijakan Privasi (/privasi).

## Yang dibangun sebagai Kullum AI
Versi orisinal dengan pola halaman/fitur setara, teks dan kode ditulis sendiri,
tanpa menyalin kode, teks, atau aset kreatorlab.id:
Beranda, Galeri Gaya, Harga, FAQ, Masuk, Dashboard, Kelas, Studio, Racik Prompt,
Kalender Konten, Tokoh Tetap, Showcase, Unduhan, Bantuan, Lisensi, Privasi.
Sistem yang berfungsi nyata di sisi klien: navigasi SPA, pencarian/filter gaya,
peracik prompt siap salin, studio pratinjau animasi kanvas yang bisa direkam jadi
WebM, kalender/tokoh/showcase tersimpan lokal, progres kelas, login demo email,
checkout demo. Pembayaran sungguhan, akun server, dan render AI sungguhan adalah
demo dan dinyatakan apa adanya di README.
