import './Footer.css';

const Footer = () => (
  <footer className="site-footer" role="contentinfo">
    <div className="container footer-inner">
      <a className="brand footer-brand" href="#home" aria-label="Camilla Cafe home">
        <span className="brand-mark" aria-hidden="true">C</span>
        <span className="brand-name">
          <strong>Camilla</strong>
          <small>Cafe</small>
        </span>
      </a>
      <p>Premium, warm, and made for campus.</p>
      <nav className="footer-links" aria-label="Footer navigation">
        <a href="#home">Home</a>
        <a href="#menu">Menu</a>
        <a href="#order">Order/Cart</a>
        <a href="#about">About</a>
        <a href="#contact">Location/Contact</a>
      </nav>
    </div>
  </footer>
);

export default Footer;