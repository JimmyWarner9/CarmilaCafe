import { useEffect, useRef, useState } from 'react';
import carmilaLogo from '../../images/carmila-logo-4k.png';
import './Header.css';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Your order', href: '#order' },
  { label: 'About', href: '#about' },
  { label: 'Find us', href: '#contact' },
];

const Header = ({ itemCount = 0 }) => {
  const [open, setOpen] = useState(false);

  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia('(max-width: 760px)');
    const onResize = () => { if (!mobile.matches) setOpen(false); };
    const onKey = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    mobile.addEventListener('change', onResize);
    document.addEventListener('keydown', onKey);
    return () => {
      mobile.removeEventListener('change', onResize);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  return (
    <header className="site-header" id="site-header">
      <div className="container nav-wrap">
        <a className="brand" onClick={close} href="#home" aria-label="Camilla Cafe home">
          <span className="brand-live" aria-hidden="true">
            <img className="brand-mark" src={carmilaLogo} alt="" />
            <span className="wasp wasp-one"></span>
            <span className="wasp wasp-two"></span>
            <span className="wasp wasp-three"></span>
          </span>
          <span className="brand-name">
            <strong>Camilla</strong>
            <small>Cafe</small>
          </span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          ref={toggleRef}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={toggle}
        >
          <span className="menu-toggle-lines" aria-hidden="true" />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <nav
          id="primary-navigation"
          className="primary-nav"
          aria-label="Primary navigation"
          data-open={open}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a className="nav-order-link" href="#order" onClick={close}>
            Order now <span className="nav-cart-count" aria-label={`${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your order`}>{itemCount}</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;