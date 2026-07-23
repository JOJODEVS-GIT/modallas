import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <section className="py-24 section-forest" style={{ marginTop: 80, minHeight: '60vh' }}>
      <div className="container">
        <div className="text-center mx-auto" style={{ maxWidth: 700 }}>
          <h1 className="mb-4" style={{ color: 'white' }}>404 — Page introuvable</h1>
          <div className="gold-line" style={{ width: 96 }}></div>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginTop: '1.5rem' }}>Cette page n'existe pas ou a été déplacée.</p>
          <Link to="/" className="btn btn-gold mt-3">Retour à l'accueil</Link>
        </div>
      </div>
    </section>
  );
}
