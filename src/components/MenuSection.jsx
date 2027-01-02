import { useEffect, useRef, useState } from 'react';
import { fetchMenu } from '../services/api.js';
import menuFallback from '../menuFallback.js';
import MenuCard from './MenuCard.jsx';
import './MenuSection.css';

const categories = ['All', 'Food', 'Drinks', 'Beverages', 'Desserts'];

const MenuSection = ({ onAddItem, locked = false }) => {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [status, setStatus] = useState('loading');

  const request = useRef(0);
  const [refreshing, setRefreshing] = useState(false);

  const loadMenu = async () => {
    const id = ++request.current;
    setRefreshing(true);
    try {
      const data = await fetchMenu();
      if (request.current !== id) return;
      setItems(data.length > 0 ? data : menuFallback);
      setStatus(data.length > 0 ? 'ready' : 'fallback');
    } catch {
      if (request.current !== id) return;
      setItems(menuFallback);
      setStatus('fallback');
    } finally {
      if (request.current === id) setRefreshing(false);
    }
  };

  useEffect(() => {
    loadMenu();
    return () => { request.current += 1; };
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
          Browse food, drinks, beverages, and desserts with prices from the available menu.
        </p>
      </div>

      <div className="menu-tabs" role="group" aria-label="Filter menu by category">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              className={`menu-tab${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-atomic="true">
        {status !== 'loading' && (
          <>{activeCategory}: {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}</>
        )}
      </p>

      {status === 'loading' && (
        <div className="menu-state" role="status" aria-live="polite">
          <p className="menu-state-title">Loading the menu…</p>
          <p className="menu-state-text">Fetching the latest items from the cafe backend.</p>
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

      {status === 'fallback' && (
        <div className="menu-notice" role="status">
          <p>
            Showing the published menu. Online ordering is temporarily unavailable; please
            confirm today's prices at the cafe.
          </p>
          <button type="button" className="button button-secondary" onClick={loadMenu} disabled={refreshing}>
            {refreshing ? 'Refreshing…' : 'Refresh menu'}
          </button>
        </div>
      )}

      {(status === 'ready' || status === 'fallback') && filteredItems.length === 0 && (
        <div className="menu-state">
          <p className="menu-state-title">No items in this category</p>
          <p className="menu-state-text">
            There are no active items under “{activeCategory}” right now.
          </p>
        </div>
      )}

      {(status === 'ready' || status === 'fallback') && filteredItems.length > 0 && (
        <ul className="menu-grid">
          {filteredItems.map((item) => (
            <li key={item.id}>
              <MenuCard item={item} onAdd={onAddItem} canOrder={status === 'ready' && !locked} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default MenuSection;