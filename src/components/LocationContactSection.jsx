import { useState } from 'react';
import './LocationContactSection.css';

const LocationContactSection = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormStatus('ready');
  };

  return (
    <section className="section-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-info">
          <p className="eyebrow">Location/Contact</p>
          <h2 id="contact-title">Find your table.</h2>
          <p className="contact-subtitle">
            Camilla Cafe is inside the Politeknik Ungku Omar campus. Stop by during
            opening hours, or send a note through the form below.
          </p>

          <ul className="contact-details">
            <li>
              <span className="contact-icon" aria-hidden="true">📍</span>
              <div>
                <strong>Location</strong>
                <p>Camilla Cafe, Politeknik Ungku Omar, 31350 Batu Pahat, Johor, Malaysia.</p>
              </div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">🕒</span>
              <div>
                <strong>Opening hours</strong>
                <p>Monday to Friday: 8:00 AM – 5:00 PM. Saturday and Sunday: 9:00 AM – 4:00 PM.</p>
              </div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">📞</span>
              <div>
                <strong>Phone</strong>
                <p>+60 7-421 0199</p>
              </div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">✉️</span>
              <div>
                <strong>Email</strong>
                <p>hello@camillacafe.puo.edu.my</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="contact-form-wrap">
          <div className="form-heading">
            <div>
              <p className="eyebrow">Say hello</p>
              <h3>Send us a note</h3>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name"
                required
                minLength={2}
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="What can we help with?"
                required
                minLength={5}
              />
            </div>
            <button type="submit" className="button button-primary contact-submit">
              Send message
            </button>
            {formStatus === 'ready' && (
              <p className="contact-status" role="status" aria-live="polite">
                Message ready to send. This form does not send data in this version.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default LocationContactSection;