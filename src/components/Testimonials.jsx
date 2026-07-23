import { useCallback, useEffect, useRef, useState } from 'react';

const testimonials = [
  { init: 'A&K', text: "L'équipe de Modallas a su capturer l'essence de notre union traditionnelle et moderne. La décoration florale était époustouflante, et chaque invité en parle encore ! Un grand merci pour avoir rendu notre journée si spéciale.", author: 'Aïcha & Kofi M.', event: 'Mariage Traditionnel' },
  { init: 'FD', text: "Pour les 7 ans de ma fille, Modallas a créé un univers safari absolument magique. Les enfants étaient émerveillés et les parents impressionnés. Professionnalisme, créativité et ponctualité au rendez-vous.", author: 'Farida D.', event: 'Anniversaire Enfant' },
  { init: 'YB', text: "Nous avons fait appel à Modallas pour notre gala annuel d'entreprise. Le résultat a dépassé nos attentes : décor élégant, éclairage parfait et service irréprochable. Nos partenaires ont été ravis !", author: 'Yann B.', event: 'Événement Corporate' },
  { init: 'SA', text: "Le baptême de notre petit ange a été sublimé par Modallas. Les compositions florales blanches et dorées étaient d'une délicatesse incroyable. Toute la famille était émue. Merci pour ce moment de grâce !", author: 'Sonia A.', event: 'Baptême' },
  { init: 'CK', text: "En tant qu’organisatrice de mariage, je collabore régulièrement avec Modallas. Leur réactivité, leur créativité et leur souci du détail en font mon partenaire privilégié. Mes clients sont toujours éblouis par leurs créations !", author: 'Christelle K.', event: 'Organisatrice de mariage' },
  { init: 'PH', text: "Pour nos 25 ans de mariage, nous voulions quelque chose d'exceptionnel. Modallas a recréé l'ambiance de notre mariage avec une touche moderne. Les larmes de joie de ma femme valaient tout l'or du monde !", author: 'Patrick H.', event: "Noces d'Argent" },
  { init: 'MD', text: "L'inauguration de notre hôtel devait être parfaite, et elle l'a été grâce à Modallas ! Du hall d'entrée aux salons VIP, chaque espace respirait le luxe et le raffinement. Une collaboration que nous renouvellerons sans hésiter.", author: 'Marc D.', event: 'Inauguration Hôtel' },
];

function Slide({ t }) {
  return (
    <div className="testimonial-slide" style={{ minWidth: '100%', flexShrink: 0 }}>
      <div className="testimonial-card">
        <div className="testimonial-quote-icon"><i className="fas fa-quote-left"></i></div>
        <p className="testimonial-text">{t.text}</p>
        <div className="testimonial-footer">
          <div className="testimonial-avatar"><span>{t.init}</span></div>
          <div className="testimonial-info">
            <p className="testimonial-author">{t.author}</p>
            <div className="testimonial-meta">
              <span className="testimonial-event">{t.event}</span>
              <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const n = testimonials.length;
  const [index, setIndex] = useState(1); // 1..n (0 et n+1 = clones)
  const [anim, setAnim] = useState(true);
  const transitioning = useRef(false);
  const autoplayRef = useRef(null);

  const slides = [testimonials[n - 1], ...testimonials, testimonials[0]];

  const startAutoplay = useCallback(() => {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => setIndex((i) => i + 1), 5000);
  }, []);

  useEffect(() => { startAutoplay(); return () => clearInterval(autoplayRef.current); }, [startAutoplay]);

  // Réactive la transition après un saut instantané (clone -> vraie slide)
  useEffect(() => {
    if (anim) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)));
    return () => cancelAnimationFrame(id);
  }, [anim]);

  const onEnd = () => {
    transitioning.current = false;
    if (index >= n + 1) { setAnim(false); setIndex(1); }
    else if (index <= 0) { setAnim(false); setIndex(n); }
  };

  const go = (i) => { if (transitioning.current) return; setIndex(i); startAutoplay(); };
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  // Swipe tactile
  const touchStart = useRef(0);
  const onTouchStart = (e) => { touchStart.current = e.changedTouches[0].screenX; };
  const onTouchEnd = (e) => {
    const end = e.changedTouches[0].screenX;
    if (end < touchStart.current - 50) next();
    if (end > touchStart.current + 50) prev();
  };

  const activeDot = ((index - 1) % n + n) % n;

  return (
    <div
      className="testimonial-carousel"
      onMouseEnter={() => clearInterval(autoplayRef.current)}
      onMouseLeave={startAutoplay}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="testimonial-track-container" style={{ overflow: 'hidden' }}>
        <div
          className="testimonial-track"
          style={{ display: 'flex', transform: `translateX(-${index * 100}%)`, transition: anim ? 'transform 0.5s ease' : 'none' }}
          onTransitionStart={() => { transitioning.current = true; }}
          onTransitionEnd={onEnd}
        >
          {slides.map((t, i) => <Slide key={i} t={t} />)}
        </div>
      </div>
      <button className="testimonial-prev" aria-label="Previous slide" onClick={prev}><i className="fas fa-chevron-left"></i></button>
      <button className="testimonial-next" aria-label="Next slide" onClick={next}><i className="fas fa-chevron-right"></i></button>
      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <button key={i} className={`testimonial-dot${i === activeDot ? ' active' : ''}`} onClick={() => go(i + 1)} />
        ))}
      </div>
    </div>
  );
}
