import { useState } from 'react';
import { Link } from 'react-router-dom';
import usePublicConfig from '../hooks/usePublicConfig';
import { storage } from '../utils/browser';

const lessons = [
  { id: 'workspace', title: 'Mengenal workspace Kullum', duration: '6 menit', description: 'Memahami alur dari ide, gaya, hingga hasil konsep.', topics: ['Beranda', 'Galeri', 'Studio'] },
  { id: 'naskah', title: 'Dari topik menjadi naskah', duration: '9 menit', description: 'Menyusun hook, konteks, isi, dan ajakan yang runtut.', topics: ['Hook', 'Storyboard', 'Caption'] },
  { id: 'suara', title: 'Suara dan subtitle', duration: '8 menit', description: 'Menyiapkan arah suara dan teks yang mudah diikuti.', topics: ['Voice over', 'Subtitle'] },
  { id: 'edit', title: 'Merapikan rekaman', duration: '12 menit', description: 'Memotong jeda dan menyusun klip agar lebih padat.', topics: ['Edit', 'Musik'] },
  { id: 'mobile', title: 'Alur kerja dari ponsel', duration: '10 menit', description: 'Mengenal batasan dan opsi produksi dari perangkat mobile.', topics: ['HP', 'Browser', 'Render'] },
  { id: 'publish', title: 'Publikasi dan evaluasi', duration: '7 menit', description: 'Menyusun kalender publikasi dan membaca hasil konten.', topics: ['Kalender', 'Analytics'] }
];

export default function Classes() {
  const config = usePublicConfig();
  const [progress, setProgress] = useState(() => storage.get('kullum:lesson-progress') || {});
  const completed = lessons.filter((lesson) => progress[lesson.id]).length;
  const videoBase = config.lessonVideoBaseUrl.replace(/\/$/, '');

  const toggleLesson = (id) => {
    const next = { ...progress, [id]: !progress[id] };
    setProgress(next);
    storage.set('kullum:lesson-progress', next);
  };

  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Kelas Kullum</p>
          <h1>Belajar membuat konten dari nol.</h1>
          <p className="lead">Modul singkat untuk memahami workspace, naskah, suara, editing, alur mobile, dan publikasi.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="section-kicker">Program belajar</p>
              <h2>{completed} dari {lessons.length} modul selesai.</h2>
            </div>
            <p className="lead">Progress disimpan lokal di browser. Video modul dapat diaktifkan melalui konfigurasi backend.</p>
          </div>
          <div className="template-grid">
            {lessons.map((lesson, index) => (
              <article className="template-card reveal" key={lesson.id}>
                <div className="template-body">
                  <span className="badge badge-primary">Modul {String(index + 1).padStart(2, '0')} · {lesson.duration}</span>
                  <h2>{lesson.title}</h2>
                  <p>{lesson.description}</p>
                  <div className="tag-list">
                    {lesson.topics.map((topic) => <span className="tag" key={topic}>{topic}</span>)}
                  </div>
                  {videoBase && (
                    <video controls preload="metadata" src={`${videoBase}/${lesson.id}.mp4`} style={{ width: '100%', marginTop: '18px', borderRadius: '12px' }}>
                      Browser tidak mendukung video.
                    </video>
                  )}
                  <button className={`button button-small button-full${progress[lesson.id] ? ' button-primary' : ' button-secondary'}`} type="button" aria-pressed={Boolean(progress[lesson.id])} onClick={() => toggleLesson(lesson.id)} style={{ marginTop: '18px' }}>
                    {progress[lesson.id] ? 'Selesai ✓' : 'Tandai selesai'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-band reveal">
            <p className="section-kicker">Langsung praktik</p>
            <h2>Setelah belajar, buat konsep pertamamu.</h2>
            <p>Studio dapat digunakan tanpa akun dan tanpa instalasi.</p>
            <Link className="button button-primary" to="/studio">Buka Studio <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
