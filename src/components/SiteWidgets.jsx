import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/* ---------- Popup Saint-Valentin (+ compte à rebours) ---------- */
function pad(n) { return n.toString().padStart(2, '0'); }

export function ValentinePopup() {
  const [active, setActive] = useState(false);
  const [cd, setCd] = useState({ d: '00', h: '00', m: '00', s: '00' });
  const dismissRef = useRef(null);

  useEffect(() => {
    const today = new Date().toDateString();
    const isDismissed = localStorage.getItem('valentinePopupDismissed');
    const dismissedDate = localStorage.getItem('valentinePopupDismissedDate');
    if (dismissedDate !== today) localStorage.removeItem('valentinePopupDismissed');
    if (isDismissed && dismissedDate === today) return;

    const t = setTimeout(() => {
      setActive(true);
      document.body.style.overflow = 'hidden';
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  // Compte à rebours vers le 14 février 2026
  useEffect(() => {
    const tick = () => {
      const target = new Date('February 14, 2026 00:00:00').getTime();
      const distance = target - Date.now();
      if (distance < 0) { setCd({ d: '00', h: '00', m: '00', s: '00' }); return; }
      setCd({
        d: pad(Math.floor(distance / 86400000)),
        h: pad(Math.floor((distance % 86400000) / 3600000)),
        m: pad(Math.floor((distance % 3600000) / 60000)),
        s: pad(Math.floor((distance % 60000) / 1000)),
      });
    };
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && active) close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  const close = () => {
    setActive(false);
    document.body.style.overflow = '';
    if (dismissRef.current && dismissRef.current.checked) {
      localStorage.setItem('valentinePopupDismissed', 'true');
      localStorage.setItem('valentinePopupDismissedDate', new Date().toDateString());
    }
  };

  return (
    <div className={`valentine-popup${active ? ' active' : ''}`} id="valentinePopup">
      <div className="valentine-overlay" onClick={close}></div>
      <div className="valentine-content">
        <button className="valentine-close" onClick={close}><i className="fas fa-times"></i></button>
        <div className="valentine-hearts">
          <span className="heart">❤</span><span className="heart">💕</span>
          <span className="heart">❤</span><span className="heart">💕</span>
          <span className="heart">❤</span><span className="heart">💕</span>
          <span className="heart">❤</span><span className="heart">💕</span>
        </div>
        <div className="valentine-body">
          <div className="valentine-icon"><i className="fas fa-heart"></i></div>
          <h2 className="valentine-title">Saint-Valentin 2026</h2>
          <p className="valentine-subtitle">Offrez une décoration inoubliable à votre moitié</p>
          <div className="valentine-countdown">
            <div className="countdown-item"><span className="countdown-value">{cd.d}</span><span className="countdown-label">Jours</span></div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item"><span className="countdown-value">{cd.h}</span><span className="countdown-label">Heures</span></div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item"><span className="countdown-value">{cd.m}</span><span className="countdown-label">Minutes</span></div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item"><span className="countdown-value">{cd.s}</span><span className="countdown-label">Secondes</span></div>
          </div>
          <p className="valentine-message">
            <i className="fas fa-gift"></i> Réservez maintenant et bénéficiez de <strong>-15%</strong> sur votre décoration !
          </p>
          <Link to="/contact" className="valentine-cta" onClick={close}>
            <i className="fas fa-calendar-check"></i> Réserver ma décoration
          </Link>
          <label className="valentine-dismiss">
            <input type="checkbox" ref={dismissRef} />
            <span>Ne plus afficher ce message</span>
          </label>
        </div>
      </div>
    </div>
  );
}

/* ---------- Bouton WhatsApp flottant ---------- */
export function WhatsAppFloat() {
  const onClick = () => {
    const phone = '+2290162685058';
    const message = "Bonjour, j'aimerais en savoir plus sur vos services.";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };
  return (
    <div className="whatsapp-float" onClick={onClick}>
      <i className="fab fa-whatsapp"></i>
    </div>
  );
}

/* ---------- Bouton retour en haut ---------- */
export function ScrollToTopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={`scroll-to-top${show ? ' show' : ''}`}
      aria-label="Retour en haut"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <i className="fas fa-arrow-up"></i>
    </button>
  );
}

/* ---------- Bandeau cookies ---------- */
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (localStorage.getItem('cookieConsent')) return;
    // Le popup Valentine s'affiche à 2.5s : on attend qu'il soit fermé (comme l'original)
    const start = setTimeout(() => {
      const check = setInterval(() => {
        const popup = document.getElementById('valentinePopup');
        if (!popup || !popup.classList.contains('active')) {
          setShow(true);
          clearInterval(check);
        }
      }, 500);
      const fallback = setTimeout(() => { clearInterval(check); setShow(true); }, 10000);
      return () => { clearInterval(check); clearTimeout(fallback); };
    }, 4000);
    return () => clearTimeout(start);
  }, []);

  const choose = (value) => {
    localStorage.setItem('cookieConsent', value);
    setShow(false);
  };

  return (
    <div className={`cookie-banner${show ? ' show' : ''}`} id="cookieBanner">
      <div className="container">
        <div className="cookie-content">
          <p>
            <i className="fas fa-cookie-bite me-2" style={{ color: 'var(--color-gold)' }}></i>
            Nous utilisons des cookies pour améliorer votre expérience sur notre site.
            En continuant à naviguer, vous acceptez notre{' '}
            <Link to="/politique-confidentialite">politique de confidentialité</Link>.
          </p>
        </div>
        <div className="cookie-buttons">
          <button className="cookie-btn cookie-btn-accept" onClick={() => choose('accepted')}>
            <i className="fas fa-check me-1"></i> Accepter
          </button>
          <button className="cookie-btn cookie-btn-decline" onClick={() => choose('declined')}>
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SiteWidgets() {
  return (
    <>
      <ValentinePopup />
      <WhatsAppFloat />
      <ScrollToTopButton />
      <CookieBanner />
    </>
  );
}
