import { Link } from 'react-router-dom';
import { LogoMark } from '../components/Brand';

const features = [
  { number: '01', icon: 'NASKAH', title: 'Naskah & hook', text: 'Susun pembuka, konteks, isi, dan ajakan yang runtut untuk topik apa pun.' },
  { number: '02', icon: 'ADEGAN', title: 'Storyboard', text: 'Pecah konsep menjadi adegan dengan waktu yang jelas dan mudah diikuti.' },
  { number: '03', icon: 'KALENDER', title: 'Kalender konten', text: 'Dapatkan tujuh ide publikasi yang saling terhubung dalam seminggu.' },
  { number: '04', icon: 'GAYA', title: 'Galeri gaya', text: 'Cari template berdasarkan kebutuhan, lalu gunakan langsung di Studio.' }
];

const steps = [
  { index: '1', title: 'Pilih gaya', text: 'Tentukan format dan suasana yang paling cocok dengan kontenmu.' },
  { index: '2', title: 'Tulis ide', text: 'Masukkan topik, target audiens, durasi, dan rasio yang diinginkan.' },
  { index: '3', title: 'Pakai hasilnya', text: 'Salin, unduh, atau simpan konsep untuk dikerjakan lebih lanjut.' }
];

const showcases = [
  { name: 'Sigap', text: 'Hook langsung dan ritme cepat untuk edukasi singkat.', from: '#1d4ed8', to: '#06b6d4' },
  { name: 'Arus', text: 'Narasi yang mengalir dari masalah sampai resolusi.', from: '#9a3412', to: '#f59e0b' },
  { name: 'Layar', text: 'Rekaman panjang menjadi klip yang lebih rapi.', from: '#0f766e', to: '#22d3ee' }
];

const faqs = [
  { question: 'Apakah Kullum AI menghasilkan video secara otomatis?', answer: 'Versi browser ini menghasilkan konsep berbasis template: naskah, storyboard, caption, dan kalender konten. Render video AI dan pembayaran membutuhkan integrasi backend terpisah.' },
  { question: 'Apakah data proyek dikirim ke server?', answer: 'Tidak. Konsep diproses di browser dan proyek yang disimpan tetap berada di penyimpanan lokal perangkatmu.' },
  { question: 'Bagaimana cara memakai gaya dari galeri?', answer: 'Buka galeri, cari gaya yang cocok, pilih detailnya, lalu tekan tombol menggunakan di Studio. Pilihan akan otomatis terisi.' },
  { question: 'Apakah website bisa dibuka di HP?', answer: 'Bisa. Seluruh halaman dirancang responsif untuk layar ponsel, tablet, dan desktop.' },
  { question: 'Apakah perlu akun untuk mencoba Studio?', answer: 'Tidak. Studio dapat langsung digunakan tanpa registrasi atau instalasi.' }
];

export default function Home() {
  return (
    <main id="main-content" tabIndex="-1">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"></span> Workspace konten untuk kreator Indonesia</p>
            <h1>Dari satu ide,<br /><span>jadi konten yang siap.</span></h1>
            <p className="lead">Kullum AI membantu merapikan ide menjadi naskah, storyboard, caption, dan kalender publikasi dalam satu alur yang sederhana.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/studio">Coba Studio <span aria-hidden="true">→</span></Link>
              <Link className="button button-secondary" to="/gaya">Lihat galeri gaya</Link>
            </div>
            <ul className="hero-points">
              <li>Tanpa instalasi</li>
              <li>Berjalan di browser</li>
              <li>Proyek tersimpan lokal</li>
            </ul>
          </div>

          <div className="hero-visual" aria-label="Pratinjau workspace Kullum AI">
            <div className="dashboard-window">
              <div className="dashboard-topbar">
                <div className="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
                <span>studio.kullum.ai / proyek-baru</span>
              </div>
              <div className="dashboard-body">
                <aside className="dashboard-sidebar" aria-hidden="true">
                  <LogoMark width="30" height="30" />
                  <span className="sidebar-icon active">01</span>
                  <span className="sidebar-icon">02</span>
                  <span className="sidebar-icon">03</span>
                  <span className="sidebar-icon">04</span>
                </aside>
                <div className="dashboard-main">
                  <div className="dash-heading">
                    <div>
                      <small>Proyek terbaru</small>
                      <h2>Kopi lokal, cerita pagi</h2>
                    </div>
                    <span className="badge">9:16</span>
                  </div>
                  <div className="dash-grid">
                    <div className="preview-card">
                      <div className="preview-art">
                        <LogoMark width="92" height="92" />
                        <span>SCENE 01</span>
                      </div>
                      <div className="preview-meta">
                        <strong>Opening yang kuat</strong>
                        <small>Hook · 00:03</small>
                      </div>
                    </div>
                    <div className="script-card">
                      <p className="script-label">Naskah / voice over</p>
                      <div className="script-line accent"></div>
                      <div className="script-line"></div>
                      <div className="script-line"></div>
                      <div className="script-line"></div>
                      <div className="script-line"></div>
                      <div className="script-quote">“Cerita yang baik dimulai dari satu pertanyaan sederhana.”</div>
                    </div>
                  </div>
                  <div className="dash-footer">
                    <span className="badge badge-success">● Konsep siap</span>
                    <Link className="button button-small button-primary" to="/studio">Buka proyek</Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="floating-note floating-note-two"><strong>12 gaya orisinal</strong>Pilih sesuai kebutuhan konten</div>
            <div className="floating-note floating-note-one"><strong>Kalender 7 hari</strong>Ide konten langsung tersusun</div>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Ringkasan kemampuan">
        <div className="container stats-grid">
          <div className="stat"><strong>12 gaya</strong><span>Template konten orisinal</span></div>
          <div className="stat"><strong>7 hari</strong><span>Kalender konten otomatis</span></div>
          <div className="stat"><strong>100% lokal</strong><span>Konsep diproses di browser</span></div>
        </div>
      </section>

      <section className="section" id="fitur">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Satu workspace</p>
              <h2>Semua yang dibutuhkan dari ide sampai publikasi.</h2>
            </div>
            <p className="lead">Tidak perlu berpindah-pindah alat. Kullum AI menyatukan tahap penting dalam produksi konten.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card reveal" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sm" id="cara-kerja">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Alur kerja</p>
              <h2>Tiga langkah. Satu konsep yang utuh.</h2>
            </div>
            <Link className="text-link" to="/studio">Mulai dari nol <span aria-hidden="true">→</span></Link>
          </div>
          <div className="steps-grid reveal">
            {steps.map((step) => (
              <article className="step" key={step.index}>
                <span className="step-index">{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contoh">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Galeri pilihan</p>
              <h2>Gaya yang tepat mengubah cara cerita diterima.</h2>
            </div>
            <Link className="text-link" to="/gaya">Lihat semua gaya <span aria-hidden="true">→</span></Link>
          </div>
          <div className="showcase-grid">
            {showcases.map((item, index) => (
              <Link className="showcase-card reveal" to="/gaya" key={item.name}>
                <div className="showcase-art" style={{ '--from': item.from, '--to': item.to }}>
                  <span>0{index + 1} / {item.name.toUpperCase()}</span>
                  <LogoMark width="86" height="86" />
                </div>
                <div className="showcase-body">
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                  <span className="text-link">Lihat gaya <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" id="harga-singkat">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Paket fleksibel</p>
              <h2>Mulai gratis, naik saat kebutuhan bertambah.</h2>
            </div>
            <Link className="text-link" to="/pricing">Bandingkan paket <span aria-hidden="true">→</span></Link>
          </div>
          <div className="steps-grid reveal">
            <article className="step"><span className="step-index">A</span><h3>Free</h3><p>Akses galeri, Studio konsep, dan kalender tujuh hari.</p></article>
            <article className="step"><span className="step-index">B</span><h3>Creator</h3><p>Semua template, penyimpanan proyek, dan ekspor naskah.</p></article>
            <article className="step"><span className="step-index">C</span><h3>Studio</h3><p>Semua fitur Creator untuk alur produksi yang lebih lengkap.</p></article>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Pertanyaan umum</p>
              <h2>Yang sering ditanyakan sebelum mulai.</h2>
            </div>
          </div>
          <div className="faq-list reveal">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-band reveal">
            <p className="section-kicker">Siap mulai?</p>
            <h2>Ubah ide pertamamu jadi konsep yang rapi hari ini.</h2>
            <p>Buka Studio, isi topik, dan lihat naskah serta kalender konten langsung terbentuk.</p>
            <Link className="button button-primary" to="/studio">Buka Kullum Studio <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
