import { useState } from 'react';
import usePublicConfig from '../hooks/usePublicConfig';
import { postJSON } from '../utils/api';

const faqs = [
  { question: 'Apakah Studio memerlukan akun?', answer: 'Tidak. Studio konsep dapat digunakan tanpa registrasi dan diproses lokal di browser.' },
  { question: 'Bagaimana mengaktifkan render video AI?', answer: 'Aktifkan adapter AI dan storage di backend melalui environment variable. React hanya menerima status publik dari /api/config.' },
  { question: 'Apakah pembayaran sudah otomatis?', answer: 'Belum. Adapter checkout disiapkan di backend dan baru aktif setelah provider dikonfigurasi.' },
  { question: 'Di mana proyek saya disimpan?', answer: 'Mode lokal menggunakan localStorage. Mode member cloud memerlukan adapter auth dan storage yang dikonfigurasi.' },
  { question: 'Bagaimana cara melaporkan masalah?', answer: 'Gunakan formulir dukungan setelah webhook support dikonfigurasi, atau tautan WhatsApp jika tersedia.' }
];

export default function Support() {
  const config = usePublicConfig();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus('');
    if (!config.supportEnabled) {
      setStatus('Form dukungan belum dikonfigurasi. Aktifkan SUPPORT_WEBHOOK_URL di backend.');
      return;
    }
    setLoading(true);
    try {
      await postJSON('/api/support', form);
      setStatus('Pesan dukungan berhasil dikirim.');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Bantuan</p>
          <h1>Ada yang perlu dibantu?</h1>
          <p className="lead">Temukan jawaban cepat atau kirim pertanyaan melalui channel yang sudah dikonfigurasi.</p>
        </div>
      </section>

      <section className="section">
        <div className="container studio-layout">
          <div className="panel studio-form">
            <h2>Kirim pertanyaan</h2>
            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="support-name">Nama</label>
                <input id="support-name" value={form.name} onChange={update('name')} required />
              </div>
              <div className="field" style={{ marginTop: '16px' }}>
                <label htmlFor="support-email">Email</label>
                <input id="support-email" type="email" value={form.email} onChange={update('email')} required />
              </div>
              <div className="field" style={{ marginTop: '16px' }}>
                <label htmlFor="support-message">Pesan</label>
                <textarea id="support-message" value={form.message} onChange={update('message')} required />
              </div>
              <button className="button button-primary button-full" type="submit" disabled={loading} style={{ marginTop: '18px' }}>{loading ? 'Mengirim…' : 'Kirim pesan'}</button>
            </form>
            {status && <p className="form-status" role="status">{status}</p>}
            {config.supportWhatsappUrl ? (
              <a className="button button-secondary button-full" href={config.supportWhatsappUrl} target="_blank" rel="noreferrer" style={{ marginTop: '10px' }}>Hubungi via WhatsApp</a>
            ) : (
              <p className="form-note" style={{ marginTop: '14px' }}>Tautan WhatsApp belum dikonfigurasi.</p>
            )}
          </div>

          <div className="panel studio-output">
            <div className="output-header">
              <div>
                <small>Pertanyaan umum</small>
                <h2>Bantuan cepat</h2>
              </div>
            </div>
            <div className="faq-list" style={{ marginTop: '22px' }}>
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
