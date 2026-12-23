import { Link } from 'react-router-dom';

const sections = [
  {
    id: 'terms',
    title: 'Ketentuan penggunaan',
    paragraphs: [
      'Pengguna bertanggung jawab atas topik, media, dan materi yang dimasukkan ke dalam Kullum AI. Jangan mengunggah konten yang melanggar hukum, privasi pihak lain, atau hak kekayaan intelektual.',
      'Hasil konsep dapat digunakan untuk kebutuhan kreatif sepanjang tidak melanggar ketentuan ini. Kullum AI dapat memperbarui fitur dan batas penggunaan untuk menjaga keamanan layanan.'
    ]
  },
  {
    id: 'privacy',
    title: 'Privasi dan data',
    paragraphs: [
      'Mode lokal menyimpan proyek di browser pengguna. Mode member dan integrasi memerlukan backend yang mengatur autentikasi, penyimpanan, dan kebijakan retensi data.',
      'Kredensial provider tidak boleh dikirim ke browser. Data yang dikirim ke backend harus dibatasi pada informasi yang benar-benar diperlukan.'
    ]
  },
  {
    id: 'refund',
    title: 'Pembatalan dan refund',
    paragraphs: [
      'Kebijakan refund untuk paket berbayar akan diatur setelah sistem pembayaran aktif. Halaman ini masih berstatus draft dan bukan bukti transaksi.',
      'Sebelum pembayaran diaktifkan, pengguna perlu melihat ringkasan paket, periode, dan ketentuan transaksi yang disediakan payment provider.'
    ]
  },
  {
    id: 'license',
    title: 'Lisensi konten dan aset',
    paragraphs: [
      'Teks, desain, dan kode Kullum AI dikembangkan sebagai implementasi orisinal. Jangan menyalin atau menjual ulang aset, template, atau konten milik pihak lain tanpa izin.',
      'Pengguna bertanggung jawab memastikan lisensi foto, video, musik, dan suara yang digunakan dalam produksi tetap sesuai.'
    ]
  }
];

export default function Legal() {
  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Dokumen legal</p>
          <h1>Ketentuan, privasi, dan lisensi.</h1>
          <p className="lead">Halaman draft orisinal yang dapat disesuaikan sebelum layanan komersial diaktifkan.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="faq-list reveal">
            {sections.map((section) => (
              <details className="faq-item" id={section.id} key={section.id} open={section.id === 'terms'}>
                <summary>{section.title}</summary>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </details>
            ))}
          </div>
          <div className="hero-actions" style={{ marginTop: '30px' }}>
            <Link className="button button-secondary" to="/bantuan">Hubungi dukungan</Link>
            <Link className="button button-secondary" to="/pricing">Lihat paket</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
