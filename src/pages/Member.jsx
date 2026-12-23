import { useState } from 'react';
import { Link } from 'react-router-dom';
import usePublicConfig from '../hooks/usePublicConfig';
import { postJSON } from '../utils/api';
import { storage } from '../utils/browser';

export default function Member() {
  const config = usePublicConfig();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoMember, setDemoMember] = useState(() => storage.get('kullum:demo-member') === true);
  const lastConcept = storage.get('kullum:last-concept');
  const savedProject = storage.get('kullum:saved-project');
  const storedPlan = storage.get('kullum:plan');
  const plan = ['free', 'creator', 'studio'].includes(storedPlan) ? storedPlan : 'free';

  const requestMagicLink = async (event) => {
    event.preventDefault();
    setMessage('');
    if (!config.authEnabled) {
      setMessage('Autentikasi belum dikonfigurasi. Gunakan mode demo atau aktifkan adapter auth di backend.');
      return;
    }
    setLoading(true);
    try {
      await postJSON('/api/auth/magic-link', { email });
      setMessage('Jika email terdaftar, tautan masuk akan dikirim. Gunakan cookie HTTP-only dari backend.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const enterDemo = () => {
    storage.set('kullum:demo-member', true);
    setDemoMember(true);
    setMessage('');
  };

  const leaveDemo = () => {
    storage.set('kullum:demo-member', false);
    setDemoMember(false);
  };

  const integrations = [
    ['Autentikasi', config.authEnabled],
    ['Engine AI', config.aiEnabled],
    ['Penyimpanan media', config.storageEnabled],
    ['Pembayaran', config.paymentsEnabled]
  ];

  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Area member</p>
          <h1>Proyek, kelas, dan integrasi dalam satu tempat.</h1>
          <p className="lead">Gunakan magic link melalui backend yang aman, atau coba dashboard dengan mode demo lokal.</p>
        </div>
      </section>

      <section className="section">
        <div className="container studio-layout">
          <div className="panel studio-form">
            {demoMember ? (
              <>
                <span className="badge badge-success">Mode demo aktif</span>
                <h2>Dashboard member</h2>
                <p className="muted">Data berikut berasal dari browser ini dan bukan akun cloud.</p>
                <div className="caption-box">
                  <h3>Paket</h3>
                  <p>{plan.charAt(0).toUpperCase()}{plan.slice(1)}</p>
                </div>
                <div className="caption-box">
                  <h3>Proyek terakhir</h3>
                  <p>{lastConcept ? `${lastConcept.topic} · ${lastConcept.template}` : 'Belum ada proyek. Buat konsep di Studio.'}</p>
                </div>
                <div className="caption-box">
                  <h3>Proyek tersimpan</h3>
                  <p>{savedProject ? 'Ada naskah yang disimpan di localStorage.' : 'Belum ada proyek tersimpan.'}</p>
                </div>
                <div className="output-actions">
                  <Link className="button button-small button-primary" to="/studio">Buka Studio</Link>
                  <button className="button button-small button-secondary" type="button" onClick={leaveDemo}>Keluar demo</button>
                </div>
              </>
            ) : (
              <>
                <span className="badge badge-primary">Masuk tanpa password</span>
                <h2>Magic link</h2>
                <p className="muted">Backend akan mengirim tautan masuk. Password tidak pernah diproses di React.</p>
                <form onSubmit={requestMagicLink}>
                  <div className="field">
                    <label htmlFor="member-email">Email</label>
                    <input id="member-email" type="email" placeholder="kamu@email.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
                  </div>
                  <button className="button button-primary button-full" type="submit" disabled={loading} style={{ marginTop: '18px' }}>{loading ? 'Mengirim…' : 'Kirim magic link'}</button>
                </form>
                <button className="button button-secondary button-full" type="button" onClick={enterDemo} style={{ marginTop: '10px' }}>Coba dashboard demo</button>
                {message && <p className="form-status" role="status">{message}</p>}
              </>
            )}
          </div>

          <div className="panel studio-output">
            <div className="output-header">
              <div>
                <small>Status sistem</small>
                <h2>Integrasi siap dikonfigurasi</h2>
              </div>
              <span className="badge">Backend required</span>
            </div>
            <div className="scene-list" style={{ marginTop: '22px' }}>
              {integrations.map(([name, enabled]) => (
                <div className="scene-item" key={name}>
                  <span className="scene-time">{enabled ? 'ON' : 'OFF'}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{enabled ? 'Adapter aktif dan kredensial berada di server.' : 'Belum dikonfigurasi. React tetap berjalan dengan mode lokal.'}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="output-actions" style={{ marginTop: '22px' }}>
              <Link className="button button-small button-secondary" to="/kelas">Buka kelas</Link>
              <Link className="button button-small button-secondary" to="/pricing">Lihat paket</Link>
              <Link className="button button-small button-secondary" to="/bantuan">Bantuan</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
