import './AboutSection.css';

const AboutSection = () => (
  <section className="section-shell" id="about" aria-labelledby="about-title">
    <div className="about-grid">
      <div className="about-visual" aria-hidden="true">
        <div className="about-mark">
          <span className="about-mark-letter">C</span>
          <div className="about-ring" />
        </div>
      </div>
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-title">Made for campus life.</h2>
        <p>
          Camilla Cafe is a campus cafe at Politeknik Ungku Omar. It was built around
          a simple idea: a warm place where students, lecturers, staff, and visitors
          can pause, recharge, and share a good drink or bite.
        </p>
        <p>
          The menu is kept short and honest, with food, drinks, beverages, and
          desserts prepared with care. Ordering is designed to be quick between
          classes and relaxed during breaks.
        </p>
        <p className="about-signoff">— The Camilla team</p>
      </div>
    </div>
  </section>
);

export default AboutSection;