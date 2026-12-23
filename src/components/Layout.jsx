import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand, { LogoMark } from './Brand';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const titles = {
    '/': 'Kullum AI — Dari ide jadi konten yang siap',
    '/gaya': 'Galeri Gaya — Kullum AI',
    '/studio': 'Studio Konsep — Kullum AI',
    '/pricing': 'Paket & Harga — Kullum AI',
    '/tools': 'Modul Produksi — Kullum AI',
    '/kelas': 'Kelas — Kullum AI',
    '/member': 'Area Member — Kullum AI',
    '/bantuan': 'Bantuan — Kullum AI',
    '/legal': 'Dokumen Legal — Kullum AI'
  };

  useEffect(() => {
    document.title = titles[pathname] || 'Kullum AI';
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      document.querySelector('[data-header]')?.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="site-header" data-header>
      <div className="container nav-wrap">
        <Brand />
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span></span><span></span><span></span>
          <span className="sr-only">{open ? 'Tutup navigasi' : 'Buka navigasi'}</span>
        </button>
        <nav className={`primary-nav${open ? ' is-open' : ''}`} id="primary-nav" aria-label="Navigasi utama">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/tools">Tool</NavLink>
          <NavLink to="/gaya">Galeri</NavLink>
          <NavLink to="/studio">Studio</NavLink>
          <NavLink to="/pricing">Harga</NavLink>
          <Link className="button button-small button-primary nav-cta" to="/member">Member</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Workspace kreatif untuk merapikan ide menjadi konsep konten yang siap diproduksi.</p>
        </div>
        <div>
          <h3>Produk</h3>
          <div className="footer-links">
            <Link to="/tools">Modul produksi</Link>
            <Link to="/gaya">Galeri gaya</Link>
            <Link to="/studio">Studio</Link>
            <Link to="/pricing">Paket</Link>
            <Link to="/kelas">Kelas</Link>
            <Link to="/member">Member</Link>
          </div>
        </div>
        <div>
          <h3>Belajar</h3>
          <div className="footer-links">
            <Link to="/#cara-kerja">Cara kerja</Link>
            <Link to="/#fitur">Fitur</Link>
            <Link to="/#faq">FAQ</Link>
            <Link to="/bantuan">Bantuan</Link>
            <Link to="/legal">Legal</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Kullum AI. Seluruh hak cipta dilindungi.</p>
        <p>Konsep konten diproses lokal di browser.</p>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten</a>
      <ScrollManager />
      <Header />
      {children}
      <Footer />
    </>
  );
}

export { LogoMark };
