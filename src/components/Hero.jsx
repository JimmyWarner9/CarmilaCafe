import './Hero.css';

const Hero = () => (
  <section className="hero" id="home" aria-labelledby="home-title">
    <div className="container hero-inner">
      <div className="hero-copy">
        <p className="eyebrow">Politeknik Ungku Omar</p>
        <h1 id="home-title">Camilla Cafe</h1>
        <p className="hero-text">
          A premium, warm campus cafe for a better everyday order.
        </p>
        <a className="button button-primary" href="#order">Order now</a>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <span className="visual-orbit visual-orbit-one" />
        <span className="visual-orbit visual-orbit-two" />
        <span className="visual-cup">
          <span className="visual-cup-handle" />
          <span className="visual-steam visual-steam-one" />
          <span className="visual-steam visual-steam-two" />
        </span>
      </div>
    </div>
  </section>
);

export default Hero;