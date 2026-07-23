import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import useScrollAnimations from '../hooks/useScrollAnimations';
import './processus.css';

const steps = [
  { icon: 'fa-comments', title: 'Premier Contact', desc: "Vous nous contactez par téléphone, email ou via notre formulaire. Nous prenons le temps d'écouter vos envies et votre vision pour votre événement." },
  { icon: 'fa-handshake', title: 'Consultation', desc: 'Rencontre en personne ou visioconférence pour discuter en détail. Nous explorons ensemble les thèmes, couleurs, ambiances et budget.' },
  { icon: 'fa-pencil-ruler', title: 'Conception & Devis', desc: "Notre équipe créative élabore un concept visuel adapté. Nous vous présentons un devis détaillé avec planches d'inspiration et propositions." },
  { icon: 'fa-check-circle', title: 'Validation', desc: "Vous validez le projet ou demandez des ajustements. Nous affinons ensemble chaque détail jusqu'à ce que tout soit parfait." },
  { icon: 'fa-hammer', title: 'Production', desc: 'Nous commandons les matériaux, créons les éléments sur mesure et préparons minutieusement chaque aspect de votre décoration.' },
  { icon: 'fa-truck', title: 'Installation', desc: 'Le jour J (ou la veille), notre équipe arrive sur place pour installer la décoration avec soin et précision selon le plan validé.' },
  { icon: 'fa-star', title: 'Votre Événement', desc: 'Profitez pleinement de votre événement dans un cadre magnifique. Nous restons disponibles pour tout ajustement de dernière minute.' },
];

const whyUs = [
  { icon: 'fa-palette', title: 'Créativité unique', desc: "Chaque projet est traité comme une œuvre d'art originale" },
  { icon: 'fa-user-check', title: 'Écoute attentive', desc: 'Vos désirs et votre vision sont au cœur de notre processus' },
  { icon: 'fa-shield-alt', title: 'Fiabilité totale', desc: 'Délais respectés, qualité garantie, engagement tenu' },
  { icon: 'fa-heart', title: 'Passion évidente', desc: 'Notre amour pour la décoration se ressent dans chaque détail' },
];

export default function Processus() {
  useScrollAnimations();
  const containerRef = useRef(null);
  const progressRef = useRef(null);

  // Animation de la timeline au scroll (portée depuis le script d'origine)
  useEffect(() => {
    const container = containerRef.current;
    const progress = progressRef.current;
    if (!container) return;
    const stepsEls = container.querySelectorAll('.timeline-step');

    const animate = () => {
      const rect = container.getBoundingClientRect();
      const containerTop = rect.top + window.scrollY;
      const containerHeight = rect.height;
      const scrollY = window.scrollY;
      const wh = window.innerHeight;
      const startTrigger = containerTop - wh * 0.7;
      const endTrigger = containerTop + containerHeight - wh * 0.3;
      let p = 0;
      if (scrollY > startTrigger) p = Math.min(1, (scrollY - startTrigger) / (endTrigger - startTrigger));
      if (progress) progress.style.height = p * containerHeight + 'px';
      stepsEls.forEach((step) => {
        if (step.getBoundingClientRect().top < wh * 0.75) step.classList.add('active');
      });
    };

    const t1 = setTimeout(animate, 100);
    const t2 = setTimeout(animate, 300);
    let ticking = false;
    const onScroll = () => {
      if (!ticking) { requestAnimationFrame(() => { animate(); ticking = false; }); ticking = true; }
    };
    let resizeTimeout;
    const onResize = () => { clearTimeout(resizeTimeout); resizeTimeout = setTimeout(animate, 100); };
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(resizeTimeout);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>Notre Processus</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.125rem', marginTop: '1.5rem' }}>
              De l'idée à la réalisation, découvrez comment nous créons votre événement de rêve
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">De l'idée à la réalisation</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
            <p className="mt-4" style={{ color: 'var(--color-muted)', maxWidth: 600, margin: '0 auto' }}>
              Découvrez les 7 étapes qui transforment votre vision en un événement inoubliable
            </p>
          </div>

          <div className="timeline-container" ref={containerRef}>
            <div className="timeline-line"></div>
            <div className="timeline-line-progress" ref={progressRef}></div>
            <div className="timeline-track">
              {steps.map((s, i) => (
                <div className="timeline-step" data-step={i + 1} key={i}>
                  <div className="step-content">
                    <h4 className="step-title"><i className={`fas ${s.icon}`}></i>{s.title}</h4>
                    <p className="step-description">{s.desc}</p>
                  </div>
                  <div className="step-node">
                    <span className="step-number">{i + 1}</span>
                    <i className={`fas ${s.icon}`}></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 section-cream">
        <div className="container">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">Pourquoi choisir Modallas ?</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <div className="row g-4">
            {whyUs.map((w) => (
              <div key={w.title} className="col-12 col-md-6 col-lg-3 fade-in-up">
                <div className="card-elegant text-center">
                  <i className={`fas ${w.icon}`} style={{ fontSize: '2.5rem', color: 'var(--color-gold)', marginBottom: '1rem' }}></i>
                  <h4>{w.title}</h4>
                  <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem' }}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 800 }}>
            <h2 className="mb-4" style={{ color: 'white' }}>Prêt à commencer l'aventure ?</h2>
            <p className="mb-5" style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              La première étape commence par un simple message. Racontez-nous votre projet.
            </p>
            <Link to="/contact" className="btn btn-gold">Nous contacter</Link>
          </div>
        </div>
      </section>
    </>
  );
}
