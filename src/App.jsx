import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Studio from './pages/Studio';
import Pricing from './pages/Pricing';
import Tools from './pages/Tools';
import Classes from './pages/Classes';
import Member from './pages/Member';
import Support from './pages/Support';
import Legal from './pages/Legal';

function NotFound() {
  return (
    <main id="main-content" tabIndex="-1">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="status-dot"></span> Halaman tidak ditemukan</p>
          <h1>Halaman ini belum tersedia.</h1>
          <p className="lead">Mungkin tautannya berubah. Kembali ke Beranda atau buka Studio untuk mulai membuat konsep.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/">Kembali ke Beranda</Link>
            <Link className="button button-secondary" to="/studio">Buka Studio</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gaya" element={<Gallery />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/kelas" element={<Classes />} />
        <Route path="/member" element={<Member />} />
        <Route path="/bantuan" element={<Support />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
