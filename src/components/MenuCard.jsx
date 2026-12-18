import './MenuCard.css';
import menuImages from '../menuImages.js';

const MenuCard = ({ item, onAdd, canOrder = true }) => (
  <article className="menu-card">
    <div className="menu-card-image">
      {menuImages[item.name] ? (
        <img src={menuImages[item.name]} alt={item.name} loading="lazy" />
      ) : (
        <span className="menu-category">{item.category}</span>
      )}
      <span className="menu-card-category">{item.category}</span>
    </div>
    <div className="menu-card-body">
      <div>
        <h3 className="menu-name">{item.name}</h3>
        <p className="menu-description">{item.description}</p>
      </div>
      <div className="menu-card-foot">
        <span className="menu-price">RM {Number(item.price).toFixed(2)}</span>
        {canOrder && (
          <button type="button" className="button button-primary button-sm" onClick={() => onAdd(item)} aria-label={`Add ${item.name} to your order`}>
            Add <span aria-hidden="true">+</span>
          </button>
        )}
      </div>
    </div>
  </article>
);

export default MenuCard;