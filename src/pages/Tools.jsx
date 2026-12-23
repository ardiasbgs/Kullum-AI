import { Link } from 'react-router-dom';
import usePublicConfig from '../hooks/usePublicConfig';

const tools = [
  { id: 'film', name: 'Film Cerita', description: 'Ubah ide atau naskah menjadi alur adegan, suara, dan musik.', input: 'Ide atau naskah', output: 'Storyboard dan konsep film' },
  { id: 'motion', name: 'Motion Graphics', description: 'Jelaskan data, proses, atau fakta melalui grafis bergerak.', input: 'Teks atau data', output: 'Konsep motion grafis' },
  { id: 'animation3d', name: 'Animasi 3D', description: 'Bangun konsep objek, tokoh, dan dunia dalam animasi 3D.', input: 'Deskripsi objek', output: 'Storyboard animasi 3D' },
  { id: 'affiliate', name: 'Video Jualan', description: 'Susun foto produk menjadi konsep video penjualan.', input: 'Foto produk', output: 'Konsep video affiliate' },
  { id: 'editor', name: 'Video Editor', description: 'Rapikan rekaman dengan konsep pemotongan, teks, dan musik.', input: 'Rekaman mentah', output: 'Rencana edit dan caption' },
  { id: 'clipper', name: 'Klip Otomatis', description: 'Ubah video panjang menjadi rencana beberapa klip pendek.', input: 'Link video panjang', output: 'Rencana klip dan hook' },
  { id: 'lyrics', name: 'Video Lirik', description: 'Ubah lirik menjadi konsep tipografi yang berirama.', input: 'Lirik atau kata-kata', output: 'Storyboard tipografi' },
  { id: 'characters', name: 'Film Tokoh', description: 'Simpan konsep tokoh agar konsisten di beberapa episode.', input: 'Deskripsi tokoh', output: 'Konsep karakter dan adegan' }
];

const workflows = [
  { index: 'HP', title: 'Browser di ponsel', text: 'Isi konsep, tinjau storyboard, dan simpan proyek langsung dari browser.' },
  { index: 'COLAB', title: 'Jalur render eksternal', text: 'Konfigurasi engine render melalui backend saat layanan sudah tersedia.' },
  { index: 'LAPTOP', title: 'Produksi lokal', text: 'Gunakan hasil konsep untuk editing, suara, dan ekspor pada perangkatmu.' }
];

export default function Tools() {
  const config = usePublicConfig();

  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Modul produksi</p>
          <h1>Satu workspace untuk semua jenis konten.</h1>
          <p className="lead">Pilih jenis produksi, siapkan input, lalu gunakan konsep di Studio. Modul AI dan media dapat diaktifkan melalui konfigurasi backend.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Daftar tool</p>
              <h2>Dari ide sampai format yang kamu butuhkan.</h2>
            </div>
            <p className="lead">Status menunjukkan kesiapan integrasi, bukan janji layanan yang belum aktif.</p>
          </div>
          <div className="feature-grid">
            {tools.map((tool, index) => {
              const connected = config.aiEnabled;
              return (
                <article className="feature-card reveal" key={tool.id}>
                  <span className="feature-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className={`badge${connected ? ' badge-success' : ' badge-primary'}`}>{connected ? 'Engine terhubung' : 'Siap konfigurasi'}</span>
                  <div className="feature-icon">{tool.input.slice(0, 3).toUpperCase()}</div>
                  <h3>{tool.name}</h3>
                  <p>{tool.description}</p>
                  <p className="form-note">Input: {tool.input} · Output: {tool.output}</p>
                  <Link className="text-link" to={`/studio?tool=${tool.id}`}>Buka di Studio <span aria-hidden="true">→</span></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Alur perangkat</p>
              <h2>Dimulai dari perangkat yang kamu miliki.</h2>
            </div>
            <Link className="text-link" to="/kelas">Lihat kelas <span aria-hidden="true">→</span></Link>
          </div>
          <div className="steps-grid reveal">
            {workflows.map((workflow) => (
              <article className="step" key={workflow.index}>
                <span className="step-index">{workflow.index}</span>
                <h3>{workflow.title}</h3>
                <p>{workflow.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-band reveal">
            <p className="section-kicker">Siap mencoba?</p>
            <h2>Pilih tool dan mulai dari konsep.</h2>
            <p>Studio tetap dapat digunakan tanpa integrasi untuk membuat naskah dan kalender konten.</p>
            <Link className="button button-primary" to="/studio">Buka Studio <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
