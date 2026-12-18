import './LocationContactSection.css';

const LocationContactSection = () => (
    <section className="section-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-info">
          <p className="eyebrow">Come by</p>
          <h2 id="contact-title">Your next break is close.</h2>
          <p className="contact-subtitle">
            Find Camilla Cafe at Politeknik Ungku Omar in Ipoh. Drop in, choose something you love, and enjoy it on campus.
          </p>

          <ul className="contact-details">
            <li>
              <span className="contact-icon" aria-hidden="true">01</span>
              <div>
                <strong>On campus</strong>
                <p>Politeknik Ungku Omar, Ipoh, Perak, Malaysia</p>
              </div>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">02</span>
              <div>
                <strong>Order ahead</strong>
                <p>Choose your items online and pay at the cafe counter.</p>
              </div>
            </li>
          </ul>
          <a
            className="button button-primary directions-link"
            href="https://www.google.com/maps/search/?api=1&query=Politeknik+Ungku+Omar+Ipoh"
            target="_blank"
            rel="noreferrer"
          >
            Get directions <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-visual" role="img" aria-label="Coffee and pastry ready for a campus break">
          <div className="contact-visual-card">
            <span className="contact-visual-sun" aria-hidden="true">✳</span>
            <p className="eyebrow">Camilla Cafe</p>
            <p className="contact-visual-title">See you<br />over coffee.</p>
            <a href="#menu">Browse the menu <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
);

export default LocationContactSection;