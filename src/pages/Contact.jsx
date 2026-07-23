import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import useScrollAnimations from '../hooks/useScrollAnimations';
import './contact.css';

emailjs.init('yk1lpW2jouyQVEkyU');

const empty = { name: '', email: '', phone: '', eventType: '', eventDate: '', budget: '', message: '' };

export default function Contact() {
  useScrollAnimations();
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [modalActive, setModalActive] = useState(false);
  const cardRef = useRef(null);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.id]: e.target.value }));

  const createConfetti = () => {
    const colors = ['#d4a54a', '#e8c47a', '#1f3a33', '#f5f0e8', '#ff6b6b', '#4ecdc4'];
    const card = cardRef.current;
    if (!card) return;
    for (let i = 0; i < 50; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + '%';
      c.style.top = '-10px';
      c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      c.style.animationDelay = Math.random() * 0.5 + 's';
      c.style.animationDuration = Math.random() * 2 + 2 + 's';
      card.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  };

  const showConfirmation = () => {
    setModalActive(true);
    document.body.style.overflow = 'hidden';
    setTimeout(createConfetti, 300);
  };
  const hideConfirmation = () => {
    setModalActive(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && modalActive) hideConfirmation(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalActive]);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    const params = {
      name: form.name,
      email: form.email || 'Non renseigné',
      phone: form.phone,
      eventType: form.eventType || 'Non renseigné',
      eventDate: form.eventDate || 'Non renseignée',
      budget: form.budget || 'Non renseigné',
      message: form.message,
    };
    emailjs
      .send('service_modallas', 'template_modallas', params)
      .then(() => { setSubmitting(false); setForm(empty); showConfirmation(); })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        setSubmitting(false); setForm(empty); showConfirmation();
      });
  };

  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>Contactez-nous</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.125rem', marginTop: '1.5rem' }}>
              Discutons de votre projet et créons ensemble un événement inoubliable
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="row g-5">
            {/* Formulaire */}
            <div className="col-12 col-lg-7 fade-in-up">
              <h2 className="mb-4">Envoyez-nous un message</h2>
              <form id="contactForm" className="contact-form" onSubmit={onSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="name" className="form-label">Nom complet *</label>
                    <input type="text" className="form-control" id="name" required value={form.name} onChange={onChange} />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="email" className="form-label">Email </label>
                    <input type="email" className="form-control" id="email" value={form.email} onChange={onChange} />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="phone" className="form-label">Téléphone (Whatsapp) *</label>
                    <input type="tel" className="form-control" id="phone" required value={form.phone} onChange={onChange} />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="eventType" className="form-label">Type d'événement</label>
                    <select className="form-select" id="eventType" value={form.eventType} onChange={onChange}>
                      <option value="">Sélectionnez</option>
                      <option value="mariage">Mariage</option>
                      <option value="anniversaire">Anniversaire</option>
                      <option value="bapteme">Baptême</option>
                      <option value="corporate">Événement professionnel</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="eventDate" className="form-label">Date de l'événement</label>
                    <input type="date" className="form-control" id="eventDate" value={form.eventDate} onChange={onChange} />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="budget" className="form-label">Budget estimé</label>
                    <select className="form-select" id="budget" value={form.budget} onChange={onChange}>
                      <option value="">Sélectionnez</option>
                      <option value="moins-100000">Moins de 100.000 F CFA</option>
                      <option value="100000-300000">100.000 F CFA - 300.000 F CFA</option>
                      <option value="300000-500000">300.000 F CFA - 500.000 F CFA</option>
                      <option value="500000-1500000">500.000 F CFA - 1.5M F CFA</option>
                      <option value="plus-1500000">Plus de 1.5M F CFA</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea className="form-control" id="message" rows="6" required
                      placeholder="Parlez-nous de votre projet, vos envies, vos attentes..."
                      value={form.message} onChange={onChange}></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className={`btn btn-gold${submitting ? ' btn-loading' : ''}`} disabled={submitting}>
                      {submitting ? (
                        <><i className="fas fa-spinner fa-spin me-2"></i>Envoi en cours...</>
                      ) : (
                        <><i className="fas fa-paper-plane me-2"></i>Envoyer le message</>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Infos de contact */}
            <div className="col-12 col-lg-5 fade-in-up">
              <div className="contact-info-card">
                <h3 className="mb-4">Informations de contact</h3>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="fas fa-phone"></i></div>
                  <div>
                    <h5>Téléphone</h5>
                    <p style={{ color: 'var(--color-muted)', margin: 0 }}>+229 01 62 68 50 58</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="fas fa-envelope"></i></div>
                  <div>
                    <h5>Email</h5>
                    <p style={{ color: 'var(--color-muted)', margin: 0 }}>modallasseventanddesign@gmail.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="fas fa-map-marker-alt"></i></div>
                  <div>
                    <h5>Adresse</h5>
                    <p style={{ color: 'var(--color-muted)', margin: 0 }}>Quartier Zogbo</p>
                    <p style={{ color: 'var(--color-muted)', margin: 0 }}>Cotonou, Bénin</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="fas fa-clock"></i></div>
                  <div>
                    <h5>Horaires d'ouverture</h5>
                    <p style={{ color: 'var(--color-muted)', margin: 0 }}>Lundi - Samedi</p>
                    <p style={{ color: 'var(--color-muted)', margin: 0 }}>09h00 - 18h00</p>
                  </div>
                </div>

                <div className="mt-4">
                  <h5 className="mb-3">Suivez-nous</h5>
                  <div className="social-links">
                    <a href="https://m.facebook.com/p/The-Modallass-Event-61560320120342" aria-label="Facebook" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
                    <a href="https://www.instagram.com/modallas_s_event_and_design?igsh=MXh6d29zMXgweHJ5ZA%3D%3D&utm_source=qr" aria-label="Instagram" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
                    <a href="https://www.tiktok.com/@modallasseventanddesign?_r=1&_t=ZM-92yyIZ3mFvn" aria-label="TikTok" target="_blank" rel="noreferrer"><i className="fab fa-tiktok"></i></a>
                    <a href="https://m.facebook.com/p/The-Modallass-Event-61560320120342" aria-label="Messenger" target="_blank" rel="noreferrer"><i className="fab fa-facebook-messenger"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="py-16 section-cream">
        <div className="container">
          <div className="text-center mb-5">
            <h2>Notre localisation</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <div style={{ width: '100%', height: 400, borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)' }}>
            <iframe
              title="Localisation Modallas"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.8!2d2.3864471!3d6.392141!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x102355f005c26db3%3A0xd12aa1ac16cfc7e9!2sZogbo%2C%20Cotonou!5e0!3m2!1sfr!2sbj!4v1707134400000"
              width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="text-center mt-4">
            <a href="https://www.google.com/maps/place/Zogbo,+Cotonou/@6.392141,2.3864471,16z" target="_blank" rel="noreferrer" className="btn btn-gold">
              <i className="fas fa-directions me-2"></i>Obtenir l'itinéraire
            </a>
          </div>
        </div>
      </section>

      {/* MODALE DE CONFIRMATION */}
      <div className={`confirmation-overlay${modalActive ? ' active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) hideConfirmation(); }}>
        <div className="confirmation-card" ref={cardRef}>
          <button className="confirmation-close" onClick={hideConfirmation}><i className="fas fa-times"></i></button>
          <div className="confirmation-icon">
            <div className="circle"><i className="fas fa-check"></i></div>
          </div>
          <h3 className="confirmation-title">Message envoyé !</h3>
          <p className="confirmation-message">
            Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.
          </p>
          <div className="confirmation-details">
            <p><strong>Prochaine étape :</strong> Nous analyserons votre demande et vous recontacterons sous 24-48h.</p>
          </div>
          <div className="confirmation-btn">
            <button className="btn btn-gold" onClick={hideConfirmation}>
              <i className="fas fa-thumbs-up me-2"></i>Parfait !
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
