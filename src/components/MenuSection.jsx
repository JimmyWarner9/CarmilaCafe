import { useEffect, useState } from 'react';
import { fetchMenu } from '../services/api.js';
import MenuCard from './MenuCard.jsx';
import './MenuSection.css';

const categories = ['All', 'Food', 'Drinks', 'Beverages', 'Desserts'];

const MenuSection = ({ onAddItem }) => {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [status, setStatus] = useState('loading');

  const loadMenu = async () => {
    try {
      const data = await fetchMenu();
      setItems(data);
      setStatus(data.length === 0 ? 'empty' : 'ready');
    } catch {
      setStatus('error');
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section className="section-shell" id="menu" aria-labelledby="menu-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Menu</p>
          <h2 id="menu-title">Good choices, made warm.</h2>
        </div>
        <p className="section-subtitle">
          Browse food, drinks, beverages, and desserts. Prices come from the cafe backend.
        </p>
      </div>

      <div className="menu-tabs" role="tablist" aria-label="Filter menu by category">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`menu-tab${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {status === 'loading' && (
        <div className="menu-state" role="status" aria-live="polite">
          <p className="menu-state-title">Loading the menu…</p>
          <p className="menu-state-text">Fetching the latest items from the cafe backend.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="menu-state" role="alert">
          <p className="menu-state-title">Menu is temporarily unavailable</p>
          <p className="menu-state-text">
            We could not load the menu right now. Please try again in a moment.
          </p>
          <button type="button" className="button button-secondary" onClick={loadMenu}>
            Try again
          </button>
        </div>
      )}

      {status === 'empty' && (
        <div className="menu-state">
          <p className="menu-state-title">No menu items yet</p>
          <p className="menu-state-text">
            The cafe team has not added active items for this category.
          </p>
        </div>
      )}

      {status === 'ready' && filteredItems.length === 0 && (
        <div className="menu-state">
          <p className="menu-state-title">No items in this category</p>
          <p className="menu-state-text">
            There are no active items under “{activeCategory}” right now.
          </p>
        </div>
      )}

      {status === 'ready' && filteredItems.length > 0 && (
        <ul className="menu-grid">
          {filteredItems.map((item) => (
            <li key={item.id}>
              <MenuCard item={item} onAdd={onAddItem} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default MenuSection;