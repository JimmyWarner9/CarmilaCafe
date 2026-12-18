import './AboutSection.css';
import storyImage from '../../images/story.jpg';

const AboutSection = () => (
  <section className="section-shell" id="about" aria-labelledby="about-title">
    <div className="about-grid">
      <div className="about-visual">
        <img src={storyImage} alt="A bright, welcoming cafe counter and seating area" />
        <span className="about-image-caption">A little space to slow down</span>
      </div>
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-title">Made for campus life.</h2>
        <p>
          Between classes, after a long shift, or on your way across campus, Camilla Cafe is here for the moments that make the day feel a little easier.
        </p>
        <p>
          Pick something from the menu, place your order online, then pay at the cafe counter when you arrive. Simple, warm, and made for campus life.
        </p>
        <a className="about-link" href="#menu">Find your next favourite <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
);

export default AboutSection;