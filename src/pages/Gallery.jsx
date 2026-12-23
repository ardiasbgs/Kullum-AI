import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogoMark } from '../components/Brand';
import { categories, templates } from '../data/templates';
import { storage } from '../utils/browser';

export default function Gallery() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return templates.filter((template) => {
      const matchesFilter = filter === 'all' || template.category === filter;
      const haystack = [template.name, template.description, template.categoryLabel, ...template.tags].join(' ').toLowerCase();
      return matchesFilter && haystack.includes(normalized);
    });
  }, [filter, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  const closeModal = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setSelected(null);
  };

  const useTemplate = () => {
    if (!selected) return;
    storage.set('kullum:selected-template', selected.id);
    navigate(`/studio?template=${encodeURIComponent(selected.id)}`);
  };

  const active = selected || templates[0];

  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Galeri gaya konten</p>
          <h1>Temukan gaya yang tepat untuk ceritamu.</h1>
          <p className="lead">Cari berdasarkan kebutuhan, buka detailnya, lalu gunakan langsung sebagai dasar konsep di Studio.</p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <div className="gallery-toolbar">
            <div className="search-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m20 20-4-4"></path>
              </svg>
              <label className="sr-only" htmlFor="gallery-search">Cari gaya konten</label>
              <input id="gallery-search" type="search" placeholder="Cari edukasi, produk, podcast…" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
            <div className="filter-list" aria-label="Filter kategori">
              {categories.map((category) => (
                <button
                  className={`filter-button${filter === category.id ? ' active' : ''}`}
                  type="button"
                  data-filter={category.id}
                  aria-pressed={filter === category.id}
                  key={category.id}
                  onClick={() => setFilter(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
          <p className="gallery-meta" aria-live="polite">{filtered.length} dari {templates.length} gaya</p>
          <div className="template-grid">
            {filtered.map((template) => (
              <article className="template-card" key={template.id}>
                <button
                  className="template-thumb"
                  type="button"
                  style={{ '--from': template.colors[0], '--to': template.colors[1], '--tilt': template.tilt }}
                  aria-label={`Lihat detail gaya ${template.name}`}
                  onClick={() => setSelected(template)}
                >
                  <span className="art-index">{String(templates.indexOf(template) + 1).padStart(2, '0')}</span>
                  <LogoMark width="76" height="76" />
                  <span className="art-play" aria-hidden="true">▶</span>
                </button>
                <div className="template-body">
                  <span className="badge badge-primary">{template.categoryLabel}</span>
                  <h2>{template.name}</h2>
                  <p>{template.description}</p>
                  <div className="tag-list">
                    {template.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <h2>Gaya tidak ditemukan</h2>
              <p>Coba kata kunci lain atau pilih filter “Semua”.</p>
            </div>
          )}
        </div>
      </section>

      <dialog
        className="modal"
        ref={dialogRef}
        aria-labelledby="modal-title"
        onClose={() => setSelected(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeModal();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeModal();
        }}
      >
        <div className="modal-inner">
          <button className="modal-close" type="button" aria-label="Tutup detail" onClick={closeModal}>×</button>
          <div className="modal-art" style={{ '--from': active.colors[0], '--to': active.colors[1] }}>
            <LogoMark width="84" height="84" />
          </div>
          <span className="badge badge-primary">Gaya konten</span>
          <h2 id="modal-title">{active.name}</h2>
          <p>{active.description}</p>
          <div className="tag-list">
            {[active.categoryLabel, ...active.tags].map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          <div className="modal-actions">
            <button className="button button-primary" type="button" onClick={useTemplate}>Gunakan di Studio <span aria-hidden="true">→</span></button>
            <button className="button button-secondary" type="button" onClick={closeModal}>Tutup</button>
          </div>
        </div>
      </dialog>
    </main>
  );
}
