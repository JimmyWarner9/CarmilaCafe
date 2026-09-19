import { useEffect, useState } from 'react';
import { fetchMenu, submitOrder } from '../services/api.js';
import CheckoutPanel from './CheckoutPanel.jsx';
import './OrderSummary.css';

const OrderSummary = ({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onResetCart,
}) => {
  const [menuById, setMenuById] = useState({});
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitStatus, setSubmitStatus] = useState('idle');

  useEffect(() => {
    let active = true;
    fetchMenu()
      .then((items) => {
        if (!active) return;
        const map = {};
        for (const item of items) {
          map[item.id] = item;
        }
        setMenuById(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const lineTotal = (item) => Number(item.price) * item.quantity;

  const cartTotal = cart.reduce((sum, line) => sum + lineTotal(line), 0);
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  const resetOrder = () => {
    setCustomerName('');
    setCustomerContact('');
    setSubmitError('');
    setSubmitStatus('idle');
    onResetCart();
  };

  return (
    <section className="section-shell section-shell-accent" id="order" aria-labelledby="order-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Order/Cart</p>
          <h2 id="order-title">Your order starts here.</h2>
        </div>
        <p className="section-subtitle">
          Add items from the menu, adjust quantities, and submit your order. Payment happens at the Camilla Cafe counter.
        </p>
      </div>

      <div className="order-layout">
        <div className="order-cart">
          <div className="order-cart-head">
            <h3>Current order</h3>
            <span className="order-count">{itemCount} item{itemCount === 1 ? '' : 's'}</span>
          </div>

          {cart.length === 0 ? (
            <div className="order-empty">
              <p className="order-empty-title">Your order is empty</p>
              <p className="order-empty-text">
                Browse the menu and add items to start your order.
              </p>
              <a className="button button-secondary" href="#menu">
                Browse the menu
              </a>
            </div>
          ) : (
            <ul className="order-lines">
              {cart.map((line) => {
                const item = menuById[line.id];
                if (!item) return null;
                return (
                  <li className="order-line" key={line.id}>
                    <div className="order-line-main">
                      <div>
                        <p className="order-line-name">{item.name}</p>
                        <p className="order-line-meta">
                          RM {Number(item.price).toFixed(2)} each
                        </p>
                      </div>
                      <p className="order-line-total">
                        RM {lineTotal(item).toFixed(2)}
                      </p>
                    </div>
                    <div className="order-line-controls">
                      <button
                        type="button"
                        className="qty-button"
                        onClick={() => onDecrease(line.id)}
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        −
                      </button>
                      <span className="qty-value" aria-live="polite">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty-button"
                        onClick={() => onIncrease(line.id)}
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemove(line.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="order-totals">
            <div className="order-total-row">
              <span>Subtotal</span>
              <strong>RM {cartTotal.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <CheckoutPanel
          cart={cart}
          menuById={menuById}
          customerName={customerName}
          customerContact={customerContact}
          onNameChange={setCustomerName}
          onContactChange={setCustomerContact}
          submitError={submitError}
          submitStatus={submitStatus}
          onSubmit={async (payload) => {
            setSubmitError('');
            setSubmitStatus('submitting');
            try {
              const result = await submitOrder(payload);
              setSubmitStatus('success');
              return result;
            } catch (error) {
              setSubmitError(error.message || 'Order could not be submitted.');
              setSubmitStatus('error');
              throw error;
            }
          }}
          onReset={resetOrder}
        />
      </div>
    </section>
  );
};

export default OrderSummary;