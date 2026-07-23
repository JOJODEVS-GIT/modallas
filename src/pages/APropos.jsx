import { Link } from 'react-router-dom';
import useScrollAnimations from '../hooks/useScrollAnimations';

const values = [
  { icon: 'fa-lightbulb', title: 'Créativité', desc: 'Chaque projet est une nouvelle histoire à raconter.' },
  { icon: 'fa-heart', title: 'Engagement', desc: "On s'implique à 100% dans chaque détail." },
  { icon: 'fa-gem', title: 'Élégance', desc: "Un œil pour l'esthétique, toujours." },
  { icon: 'fa-brain', title: 'Émotion', desc: 'On crée des moments qui restent dans la mémoire.' },
  { icon: 'fa-award', title: 'Professionnalisme', desc: 'Du premier contact à la livraison.' },
];

export default function APropos() {
  useScrollAnimations();
  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>L'âme derrière Modallas</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="mx-auto fade-in-up" style={{ maxWidth: 1000 }}>
            <h2 className="text-center mb-4">Notre Histoire</h2>
            <div className="gold-line mb-5" style={{ width: 96 }}></div>
            <div style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-muted)' }}>
              <p>
                Modallas's Event &amp; Design est née d'une passion profonde pour l'esthétique et la mise en scène. Depuis nos débuts, nous avons toujours cru que chaque événement mérite d'être sublimé, que chaque célébration mérite son moment de magie.
              </p>
              <p>
                Notre approche unique combine la créativité florale, le sens du détail et une écoute attentive des désirs de nos clients. Nous ne nous contentons pas de décorer — nous créons des atmosphères, des émotions, des souvenirs qui perdurent.
              </p>
              <p>
                Au fil des années, Modallas's s'est imposé comme un acteur créatif et fiable dans le paysage événementiel de Cotonou. L'ouverture de notre showroom représente une nouvelle étape dans notre engagement : offrir un lieu d'inspiration où chaque visiteur peut toucher, ressentir et imaginer son événement parfait.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 section-cream">
        <div className="container">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">Ce qui nous guide</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <div className="row g-4">
            {values.map((v) => (
              <div key={v.title} className="col-12 col-md-6 col-lg-4 col-xl fade-in-up">
                <div className="card-elegant text-center">
                  <div className="card-icon"><i className={`fas ${v.icon}`}></i></div>
                  <h3 className="card-title">{v.title}</h3>
                  <p className="card-description">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="showroom" className="py-24">
        <div className="container">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">Découvrez notre Showroom</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6 fade-in-up">
              <div className="rounded overflow-hidden" style={{ boxShadow: 'var(--shadow-elegant)' }}>
                <img src="/images/showroom.webp" alt="Showroom Modallas" className="w-100" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="col-12 col-lg-6 fade-in-up">
              <div className="space-y-4">
                <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
                  Notre showroom est bien plus qu'un simple espace de vente. C'est un lieu d'inspiration où vous pouvez découvrir notre collection d'articles de décoration, admirer nos compositions florales et recevoir des conseils personnalisés de notre équipe.
                </p>
                <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--color-muted)', marginBottom: '2rem' }}>
                  Venez explorer nos créations, toucher les textures, visualiser les couleurs et imaginer votre prochain événement dans un cadre chaleureux et accueillant.
                </p>
                <div className="mb-4">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <i className="fas fa-map-marker-alt" style={{ color: 'var(--color-gold)', fontSize: '1.5rem', marginTop: '0.25rem' }}></i>
                    <div>
                      <p className="fw-bold mb-1">Adresse</p>
                      <p style={{ color: 'var(--color-muted)', margin: 0 }}>Quartier Zogbo, Cotonou, Bénin</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-start gap-3">
                    <i className="fas fa-clock" style={{ color: 'var(--color-gold)', fontSize: '1.5rem', marginTop: '0.25rem' }}></i>
                    <div>
                      <p className="fw-bold mb-1">Horaires</p>
                      <p style={{ color: 'var(--color-muted)', margin: 0 }}>Lundi – Samedi : 09h00 – 18h00</p>
                      <p style={{ color: 'var(--color-muted)', margin: 0 }}>Dimanche : Fermé</p>
                    </div>
                  </div>
                </div>
                <div className="pt-3">
                  <a href="https://www.google.com/maps/place/Zogbo,+Cotonou/@6.392141,2.3864471,16z" target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                    <i className="fas fa-map-marked-alt me-2"></i>Voir sur Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 800 }}>
            <h2 className="mb-4" style={{ color: 'white' }}>Prêt à créer votre événement de rêve ?</h2>
            <p className="mb-5" style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Contactez-nous pour discuter de votre projet et recevoir un devis personnalisé.
            </p>
            <Link to="/contact" className="btn btn-gold">Demander un devis gratuit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
