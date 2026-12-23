import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import usePublicConfig from '../hooks/usePublicConfig';
import { postJSON } from '../utils/api';
import { storage } from '../utils/browser';

const plans = [
  {
    id: 'free',
    badge: 'Untuk mencoba',
    name: 'Free',
    description: 'Semua yang dibutuhkan untuk merapikan ide pertama.',
    monthly: 'Rp0',
    yearly: 'Rp0',
    period: '/selamanya',
    note: 'Tanpa kartu atau registrasi',
    features: ['Akses galeri 12 gaya', 'Naskah dan storyboard', 'Caption dan hashtag', 'Kalender konten 7 hari'],
    featured: false
  },
  {
    id: 'creator',
    badge: 'Paling populer',
    name: 'Creator',
    description: 'Untuk kreator yang rutin menghasilkan konten.',
    monthly: 'Rp49.000',
    yearly: 'Rp39.000',
    period: '/bulan',
    note: 'Pembayaran demo, belum terhubung',
    features: ['Semua fitur Free', 'Semua template tanpa batas', 'Simpan proyek di browser', 'Unduh naskah dalam format TXT', 'Pratinjau adegan otomatis'],
    featured: true
  },
  {
    id: 'studio',
    badge: 'Untuk tim',
    name: 'Studio',
    description: 'Untuk alur produksi yang lebih lengkap dan terstruktur.',
    monthly: 'Rp99.000',
    yearly: 'Rp79.000',
    period: '/bulan',
    note: 'Pembayaran demo, belum terhubung',
    features: ['Semua fitur Creator', 'Semua format output', 'Kalender konten mingguan', 'Ekspor konsep lengkap', 'Akses awal fitur baru'],
    featured: false
  }
];

const comparison = [
  ['Galeri gaya', true, true, true],
  ['Naskah & storyboard', true, true, true],
  ['Kalender 7 hari', true, true, true],
  ['Simpan proyek lokal', false, true, true],
  ['Unduh konsep TXT', false, true, true],
  ['Akses awal fitur baru', false, false, true]
];

const faqs = [
  { question: 'Apakah pembayaran sudah aktif?', answer: 'Aktif setelah adapter payment dikonfigurasi. Tombol akan mengarahkan pengguna ke checkout provider melalui backend.' },
  { question: 'Bagaimana cara mengganti periode?', answer: 'Gunakan tombol Bulanan atau Tahunan di atas kartu harga untuk melihat perbandingan nominal.' },
  { question: 'Apakah konsep tersimpan di server?', answer: 'Tidak. Fitur simpan proyek menggunakan localStorage pada browser yang sama.' }
];

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState('');
  const config = usePublicConfig();
  const navigate = useNavigate();

  const choosePlan = async (plan) => {
    storage.set('kullum:plan', plan);
    setMessage('');
    if (plan !== 'free' && config.paymentsEnabled) {
      setLoading(plan);
      try {
        const data = await postJSON('/api/payments/checkout', { plan, period: billing });
        if (!data.checkoutUrl) throw new Error('Provider tidak mengembalikan checkout URL.');
        window.location.assign(data.checkoutUrl);
        return;
      } catch (error) {
        setMessage(error.message);
        setLoading('');
        return;
      }
    }
    navigate(`/studio?plan=${encodeURIComponent(plan)}`);
  };

  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Paket & harga</p>
          <h1>Pilih alur kerja yang paling cocok.</h1>
          <p className="lead">Mulai dengan semua alat konsep dasar, lalu naik level saat workflow kontenmu berkembang.</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Paket Kullum AI</p>
              <h2>Transparan dari awal.</h2>
            </div>
            <div className="billing-toggle" aria-label="Pilih periode pembayaran">
              <button className={`billing-button${billing === 'monthly' ? ' active' : ''}`} type="button" aria-pressed={billing === 'monthly'} onClick={() => setBilling('monthly')}>Bulanan</button>
              <button className={`billing-button${billing === 'yearly' ? ' active' : ''}`} type="button" aria-pressed={billing === 'yearly'} onClick={() => setBilling('yearly')}>Tahunan</button>
            </div>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card reveal${plan.featured ? ' featured' : ''}`} key={plan.id}>
                <span className={`badge${plan.featured ? ' badge-primary' : ''}`}>{plan.badge}</span>
                <h2>{plan.name}</h2>
                <p>{plan.description}</p>
                <div className="price">
                  <span className="price-value">{billing === 'monthly' ? plan.monthly : plan.yearly}</span>
                  <small>{plan.id === 'free' ? plan.period : billing === 'monthly' ? plan.period : '/bulan, bayar tahunan'}</small>
                </div>
                <p className="price-note">{plan.id === 'free' ? plan.note : config.paymentsEnabled ? 'Checkout melalui payment provider' : 'Pembayaran demo, belum terhubung'}</p>
                <ul className="feature-list">
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <button className={`button button-full${plan.featured ? ' button-primary' : ' button-secondary'}`} type="button" disabled={Boolean(loading)} onClick={() => choosePlan(plan.id)}>
                  {loading === plan.id ? 'Menghubungkan…' : plan.id === 'free' ? 'Mulai gratis' : `Pilih ${plan.name}`}
                </button>
              </article>
            ))}
          </div>
          {message && <p className="form-status" role="status" style={{ marginTop: '20px' }}>{message}</p>}
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Perbandingan</p>
              <h2>Apa yang kamu dapatkan?</h2>
            </div>
          </div>
          <div className="comparison-wrap reveal">
            <table className="comparison-table">
              <thead>
                <tr><th>Fitur</th><th>Free</th><th>Creator</th><th>Studio</th></tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    {row.slice(1).map((included, index) => <td key={index}>{included ? '✓' : '—'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="faq-harga">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Seputar paket</p>
              <h2>Sebelum memilih paket.</h2>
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
            <p className="section-kicker">Masih ragu?</p>
            <h2>Coba semua alat konsep dengan paket Free.</h2>
            <p>Tidak perlu registrasi. Langsung buka Studio dan buat konsep pertamamu.</p>
            <Link className="button button-primary" to="/studio">Buka Studio gratis <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
