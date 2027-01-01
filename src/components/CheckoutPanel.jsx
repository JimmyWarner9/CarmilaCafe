import { useState } from 'react';
import './CheckoutPanel.css';

const CheckoutPanel = ({
  cart,
  menuById,
  customerName,
  customerContact,
  onNameChange,
  onContactChange,
  submitError,
  submitStatus,
  onSubmit,
  onReset,
}) => {
  const [confirmation, setConfirmation] = useState(null);

  const subtotal = cart.reduce(
    (sum, line) => sum + Number(menuById[line.id]?.price ?? 0) * line.quantity,
    0,
  );

  const overLimit = cart.find(line => line.quantity > 99);
  const canSubmit =
    !overLimit &&
    customerName.trim().length <= 120 &&
    customerContact.trim().length <= 120 &&
    cart.length > 0 &&
    customerName.trim().length > 0 &&
    customerContact.trim().length > 0 &&
    submitStatus !== 'submitting';

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit) return;

    const items = cart.map((line) => ({
      itemId: line.id,
      quantity: line.quantity,
    }));

    try {
      const result = await onSubmit({
        customerName: customerName.trim(),
        customerContact: customerContact.trim(),
        items,
      });
      setConfirmation({ ...result, subtotal: result.subtotal ?? subtotal });
    } catch {
      // Error is already surfaced by the parent via submitError.
    }
  };

  const startNewOrder = () => {
    setConfirmation(null);
    onReset();
  };

  if (confirmation) {
    return (
      <div className="checkout-card checkout-card-success" role="status" aria-live="polite">
        <div className="checkout-success-icon" aria-hidden="true">
          <span>✓</span>
        </div>
        <h3>Order received</h3>
        <p className="checkout-order-number">
          Order number: <strong>{confirmation.orderNumber}</strong>
        </p>
        <p className="checkout-total">
          Total: RM {Number(confirmation.subtotal).toFixed(2)}
        </p>
        <p className="checkout-instruction">
          Please pay at the Camilla Cafe counter.
        </p>
        <p className="checkout-status-text">
          Status: {confirmation.status || 'received'}
        </p>
        <div className="checkout-actions">
          <button type="button" className="button button-primary" onClick={startNewOrder}>
            Start a new order
          </button>
          <a className="button button-secondary" href="#menu" onClick={startNewOrder}>
            Start a new order from the menu
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-card">
      <div className="checkout-head">
        <h3>Checkout</h3>
        <span className="checkout-note">Pay at counter</span>
      </div>

      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <div className="checkout-field">
          <label htmlFor="customer-name">Name</label>
          <input
            disabled={submitStatus === 'submitting'}
            id="customer-name"
            type="text"
            value={customerName}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Your name"
            required
            maxLength={120}
          />
        </div>
        <div className="checkout-field">
          <label htmlFor="customer-contact">Contact</label>
          <input
            disabled={submitStatus === 'submitting'}
            id="customer-contact"
            type="text"
            value={customerContact}
            onChange={(event) => onContactChange(event.target.value)}
            placeholder="Phone or student ID"
            required
            maxLength={120}
          />
        </div>

        <div className="checkout-review">
          <h4>Order review</h4>
          {cart.length === 0 ? (
            <p className="checkout-empty">No items in your order yet.</p>
          ) : (
            <ul className="checkout-lines">
              {cart.map((line) => {
                const item = menuById[line.id];
                if (!item) return null;
                return (
                  <li className="checkout-line" key={line.id}>
                    <span>
                      {item.name} × {line.quantity}
                    </span>
                    <strong>
                      RM {(Number(item.price) * line.quantity).toFixed(2)}
                    </strong>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="checkout-total-row">
            <span>Total</span>
            <strong>RM {subtotal.toFixed(2)}</strong>
          </div>

          <p className="checkout-payment-note">
            Payment happens at the Camilla Cafe counter. No online payment is collected.
          </p>
        </div>

        {overLimit && (
          <p className="checkout-error" role="alert">
            Reduce {menuById[overLimit.id].name} to 99 or fewer before submitting.
          </p>
        )}

        {submitError && (
          <p className="checkout-error" role="alert">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          className="button button-primary checkout-submit"
          disabled={!canSubmit}
        >
          {submitStatus === 'submitting' ? 'Submitting…' : 'Submit order'}
        </button>
      </form>
    </div>
  );
};

export default CheckoutPanel;