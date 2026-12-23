import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Toast from '../components/Toast';
import usePublicConfig from '../hooks/usePublicConfig';
import { templates } from '../data/templates';
import { copyText, downloadText, storage } from '../utils/browser';
import { buildConcept, formatTime, plainText, slugify } from '../utils/concept';
import { submitMediaJob } from '../utils/media';

export default function Studio() {
  const [searchParams] = useSearchParams();
  const requestedTemplate = searchParams.get('template') || storage.get('kullum:selected-template');
  const [templateId, setTemplateId] = useState(templates.some((item) => item.id === requestedTemplate) ? requestedTemplate : templates[0].id);
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('edukatif');
  const [duration, setDuration] = useState(30);
  const [format, setFormat] = useState('9:16');
  const [audience, setAudience] = useState('');
  const [sourceType, setSourceType] = useState('none');
  const [sourceFile, setSourceFile] = useState(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [concept, setConcept] = useState(null);
  const [activeTab, setActiveTab] = useState('script');
  const [previewIndex, setPreviewIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');
  const requestedPlan = searchParams.get('plan') || storage.get('kullum:plan');
  const requestedTool = searchParams.get('tool');
  const config = usePublicConfig();
  const closeToast = useCallback(() => setToastMessage(''), []);

  useEffect(() => {
    const requested = searchParams.get('template');
    if (requested && templates.some((item) => item.id === requested)) {
      setTemplateId(requested);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!playing || !concept) return undefined;
    const timer = setInterval(() => {
      setPreviewIndex((index) => (index + 1) % concept.scenes.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [playing, concept]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormStatus('');
    const nextConcept = buildConcept({ templateId, topic, tone, duration: Number(duration), format, audience });
    setConcept(nextConcept);
    setPreviewIndex(0);
    setPlaying(false);
    setActiveTab('script');
    setFormStatus('Konsep berhasil dibuat dan siap disunting.');
    storage.set('kullum:last-concept', {
      topic: nextConcept.topic,
      template: nextConcept.template.id,
      updatedAt: new Date().toISOString()
    });
    if (sourceType !== 'none') {
      try {
        const result = await submitMediaJob({ config, sourceType, file: sourceFile, sourceUrl, concept: nextConcept });
        setToastMessage(result?.jobId ? `Job AI ${result.jobId} berhasil dibuat.` : 'Permintaan media berhasil dikirim ke backend.');
      } catch (error) {
        setToastMessage(`Konsep lokal tetap dibuat. ${error.message}`);
      }
    }
    if (window.innerWidth < 1080) {
      setTimeout(() => document.getElementById('output-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  };

  const handleCopy = async () => {
    if (!concept) return;
    try {
      await copyText(plainText(concept));
      setToastMessage('Naskah dan caption berhasil disalin.');
    } catch {
      setToastMessage('Browser tidak mengizinkan salin otomatis. Gunakan unduh sebagai alternatif.');
    }
  };

  const handleDownload = () => {
    if (!concept) return;
    downloadText(`kullum-${slugify(concept.topic)}.txt`, plainText(concept));
    setToastMessage('File konsep berhasil diunduh.');
  };

  const handleSave = () => {
    if (!concept) return;
    const saved = storage.set('kullum:saved-project', plainText(concept));
    setToastMessage(saved ? 'Proyek disimpan di browser ini.' : 'Penyimpanan lokal tidak tersedia di browser ini.');
  };

  const currentScene = concept?.scenes[previewIndex] || concept?.scenes[0];

  return (
    <main className="studio-page" id="main-content" tabIndex="-1">
      <section className="container studio-hero">
        <div>
          <p className="eyebrow"><span className="status-dot"></span> Kullum Studio</p>
          <h1>Ubah ide jadi konsep konten.</h1>
          <p>Isi detail proyek, lalu dapatkan naskah, storyboard, caption, dan kalender tujuh hari dalam satu alur.</p>
        </div>
        <div className="tag-list">
          {requestedPlan && ['free', 'creator', 'studio'].includes(requestedPlan) && (
            <span className="badge badge-primary">Paket {requestedPlan.charAt(0).toUpperCase()}{requestedPlan.slice(1)}</span>
          )}
          {requestedTool && <span className="badge">Tool: {requestedTool}</span>}
        </div>
      </section>

      <section className="container studio-layout" aria-label="Studio konsep konten">
        <form className="panel studio-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="template">Gaya konten</label>
            <select id="template" value={templateId} onChange={(event) => setTemplateId(event.target.value)} required>
              {templates.map((template) => <option value={template.id} key={template.id}>{template.name} — {template.categoryLabel}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="topic">Topik konten</label>
            <input id="topic" type="text" minLength="3" maxLength="120" placeholder="Contoh: cara memilih kopi lokal" value={topic} onChange={(event) => setTopic(event.target.value)} required />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="tone">Nada suara</label>
              <select id="tone" value={tone} onChange={(event) => setTone(event.target.value)}>
                <option value="santai">Santai</option>
                <option value="profesional">Profesional</option>
                <option value="edukatif">Edukatif</option>
                <option value="penjualan">Penjualan</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="format">Format</label>
              <select id="format" value={format} onChange={(event) => setFormat(event.target.value)}>
                <option value="9:16">9:16 — Reels/TikTok</option>
                <option value="1:1">1:1 — Feed</option>
                <option value="16:9">16:9 — YouTube</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="duration">Durasi konsep</label>
            <div className="range-row">
              <input id="duration" type="range" min="15" max="60" step="15" value={duration} onChange={(event) => setDuration(event.target.value)} />
              <output htmlFor="duration">{duration} dtk</output>
            </div>
          </div>
          <div className="field">
            <label htmlFor="audience">Target audiens <span>(opsional)</span></label>
            <input id="audience" type="text" maxLength="80" placeholder="Contoh: pemula yang baru mulai ngopi" value={audience} onChange={(event) => setAudience(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="source-type">Sumber media <span>(opsional)</span></label>
            <select id="source-type" value={sourceType} onChange={(event) => setSourceType(event.target.value)}>
              <option value="none">Tanpa media</option>
              <option value="file">Upload foto atau rekaman</option>
              <option value="url">Link video atau referensi</option>
            </select>
          </div>
          {sourceType === 'file' && (
            <div className="field">
              <label htmlFor="source-file">Pilih file</label>
              <input id="source-file" type="file" accept="image/*,video/*" onChange={(event) => setSourceFile(event.target.files?.[0] || null)} />
            </div>
          )}
          {sourceType === 'url' && (
            <div className="field">
              <label htmlFor="source-url">URL HTTPS</label>
              <input id="source-url" type="url" placeholder="https://youtube.com/watch?v=..." value={sourceUrl} onChange={(event) => setSourceUrl(event.target.value)} required />
            </div>
          )}
          <button className="button button-primary button-full" type="submit">Buat konsep <span aria-hidden="true">→</span></button>
          <p className="form-note">AI: {config.aiEnabled ? 'terhubung' : 'belum dikonfigurasi'} · Storage: {config.storageEnabled ? 'terhubung' : 'belum dikonfigurasi'}. Konsep lokal tetap tersedia.</p>
          <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
        </form>

        <div className="panel studio-output" aria-live="polite">
          {!concept ? (
            <div className="output-empty">
              <div>
                <div className="empty-icon" aria-hidden="true">✦</div>
                <h2>Konsepmu akan muncul di sini</h2>
                <p>Isi formulir di samping, lalu tekan “Buat konsep”.</p>
              </div>
            </div>
          ) : (
            <div id="output-content">
              <div className="output-header">
                <div>
                  <small>Konsep untuk</small>
                  <h2>{concept.topic}</h2>
                </div>
                <span className="badge badge-success">{concept.format} · {concept.duration} detik</span>
              </div>

              <div className="output-tabs" role="tablist" aria-label="Jenis hasil konsep">
                <button className={`tab-button${activeTab === 'script' ? ' active' : ''}`} type="button" role="tab" aria-selected={activeTab === 'script'} onClick={() => setActiveTab('script')}>Naskah & caption</button>
                <button className={`tab-button${activeTab === 'calendar' ? ' active' : ''}`} type="button" role="tab" aria-selected={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')}>Kalender 7 hari</button>
              </div>

              {activeTab === 'script' ? (
                <div className="tab-panel">
                  <div className="concept-preview" style={{ '--from': concept.template.colors[0], '--to': concept.template.colors[1] }}>
                    <div className="preview-scene">
                      <small>{currentScene ? `${formatTime(currentScene.start)}–${formatTime(currentScene.end)} · ${currentScene.title}` : ''}</small>
                      <strong>{currentScene?.text}</strong>
                    </div>
                  </div>
                  <div className="preview-controls">
                    <span>Pratinjau berpindah adegan setiap 2,6 detik</span>
                    <button className="play-button" type="button" onClick={() => setPlaying((value) => !value)}>{playing ? 'Ⅱ Jeda pratinjau' : '▶ Putar pratinjau'}</button>
                  </div>
                  <div className="scene-list">
                    {concept.scenes.map((scene) => (
                      <article className="scene-item" key={`${scene.start}-${scene.title}`}>
                        <span className="scene-time">{formatTime(scene.start)}–{formatTime(scene.end)}</span>
                        <div>
                          <h3>{scene.title}</h3>
                          <p>{scene.text}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                  <div className="caption-box">
                    <h3>Caption siap pakai</h3>
                    <p>{concept.caption}</p>
                    <p className="hashtags">{concept.hashtags}</p>
                  </div>
                  <div className="output-actions">
                    <button className="button button-small button-primary" type="button" onClick={handleCopy}>Salin konsep</button>
                    <button className="button button-small button-secondary" type="button" onClick={handleDownload}>Unduh .txt</button>
                    <button className="button button-small button-secondary" type="button" onClick={handleSave}>Simpan proyek</button>
                  </div>
                </div>
              ) : (
                <div className="tab-panel">
                  <div className="calendar-grid">
                    {concept.calendar.map((day) => (
                      <div className="calendar-day" key={day.day}>
                        <strong>{day.day}</strong>
                        <span>{day.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="steps-grid reveal">
            <article className="step"><span className="step-index">1</span><h3>Masukkan ide</h3><p>Topik yang jelas membantu konsep terasa lebih terarah.</p></article>
            <article className="step"><span className="step-index">2</span><h3>Tinjau adegan</h3><p>Gunakan pratinjau untuk melihat alur cerita per bagian.</p></article>
            <article className="step"><span className="step-index">3</span><h3>Ambil hasilnya</h3><p>Salin atau unduh naskah untuk produksi berikutnya.</p></article>
          </div>
        </div>
      </section>
      <Toast message={toastMessage} onClose={closeToast} />
    </main>
  );
}
