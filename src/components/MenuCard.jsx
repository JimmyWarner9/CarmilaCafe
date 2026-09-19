import './MenuCard.css';

const MenuCard = ({ item, onAdd }) => (
  <article className="menu-card">
    <div className="menu-card-top">
      <span className="menu-category">{item.category}</span>
    </div>
    <div className="menu-card-body">
      <div>
        <h3 className="menu-name">{item.name}</h3>
        <p className="menu-description">{item.description}</p>
      </div>
      <div className="menu-card-foot">
        <span className="menu-price">RM {Number(item.price).toFixed(2)}</span>
        <button type="button" className="button button-primary button-sm" onClick={() => onAdd(item)}>
          Add
        </button>
      </div>
    </div>
  </article>
);

export default MenuCard;