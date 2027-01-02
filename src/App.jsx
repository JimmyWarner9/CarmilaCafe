import { useState } from 'react';
import './styles.css';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MenuSection from './components/MenuSection.jsx';
import OrderSummary from './components/OrderSummary.jsx';
import AboutSection from './components/AboutSection.jsx';
import LocationContactSection from './components/LocationContactSection.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [submitStatus, setSubmitStatus] = useState('idle');
  const locked = submitStatus === 'submitting' || submitStatus === 'success';
  const [cart, setCart] = useState([]);

  const handleAddItem = (item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const handleIncrease = (id) => {
    setCart((prev) =>
      prev.map((line) =>
        line.id === id ? { ...line, quantity: line.quantity + 1 } : line,
      ),
    );
  };

  const handleDecrease = (id) => {
    setCart((prev) =>
      prev
        .map((line) => (line.id === id ? { ...line, quantity: line.quantity - 1 } : line))
        .filter((line) => line.quantity > 0),
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
  };

  const handleResetCart = () => {
    setCart([]);
  };

  const itemCount = cart.reduce((total, line) => total + line.quantity, 0);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header itemCount={itemCount} />
      <main id="main-content">
        <Hero />
        <MenuSection onAddItem={handleAddItem} locked={locked} />
        <OrderSummary
          submitStatus={submitStatus}
          setSubmitStatus={setSubmitStatus}
          locked={locked}
          cart={cart}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
          onResetCart={handleResetCart}
        />
        <AboutSection />
        <LocationContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;