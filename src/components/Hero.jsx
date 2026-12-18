import './Hero.css';
import heroImage from '../../images/hero.jpg';

const Hero = () => (
  <section className="hero" id="home" aria-labelledby="home-title">
    <div className="container hero-inner">
      <div className="hero-copy">
        <p className="eyebrow">A little pause on campus</p>
        <h1 id="home-title">Good coffee.<br /><em>Good day.</em></h1>
        <p className="hero-text">
          Find your favourite coffee, something fresh to eat, and a warm welcome at Camilla Cafe.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#menu">Explore the menu <span aria-hidden="true">↗</span></a>
          <a className="hero-text-link" href="#about">A cafe for campus life</a>
        </div>
        <div className="hero-note">
          <span className="hero-note-mark" aria-hidden="true">✳</span>
          <span>Made for students, staff &amp; good breaks</span>
        </div>
      </div>
      <div className="hero-visual">
        <img src={heroImage} alt="A freshly brewed cup of coffee" fetchPriority="high" />
        <div className="hero-image-note">
          <span className="hero-image-note-icon" aria-hidden="true">☕</span>
          <span><strong>Your campus coffee stop</strong><small>Take a moment. Make it yours.</small></span>
        </div>
      </div>
    </div>
    <div className="hero-bottom-line" aria-hidden="true"><span />Good things are brewing<span /></div>
  </section>
);

export default Hero;