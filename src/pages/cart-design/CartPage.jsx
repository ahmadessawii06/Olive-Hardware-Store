import { useRef } from "react";
import { Link } from "react-router-dom";
import { paths } from "./icons";
import "./cart.css";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (value) => usd.format(value);

function Icon({ name, size = "" }) {
  return <svg className={`oc-icon ${size}`} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: paths[name] }} />;
}

function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="oc-item">
      <div className="oc-item-media">
        <img className="oc-item-image" src={item.image} alt={item.name} />
      </div>
      <div className="oc-item-info">
        {typeof item.inStock === "boolean" && (
          <span className={`oc-stock${item.inStock ? "" : " unavailable"}`}>
            {item.inStock && <Icon name="check" size="sm" />}
            {item.inStock ? "In Stock" : "Out of Stock"}
          </span>
        )}
        <h3>{item.name}</h3>
      </div>
      <div className="oc-price">
        <strong>{money(item.price * item.quantity)}</strong>
        {item.old_price > item.price && <del>{money(item.old_price * item.quantity)}</del>}
      </div>
      <div className="oc-item-controls">
        <div className="oc-stepper" role="group" aria-label={`Quantity for ${item.name}`}>
          <button type="button" aria-label={`Decrease quantity of ${item.name}`} disabled={item.quantity <= 1} onClick={() => onQuantityChange(item.cartKey, item.quantity - 1)}>
            <Icon name="minus" size="sm" />
          </button>
          <output aria-live="polite">{item.quantity}</output>
          <button type="button" aria-label={`Increase quantity of ${item.name}`} disabled={item.inStock === false || item.quantity >= (item.maxQuantity ?? Infinity)} onClick={() => onQuantityChange(item.cartKey, item.quantity + 1)}>
            <Icon name="plus" size="sm" />
          </button>
        </div>
        <button type="button" className="oc-remove" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item)}>
          <Icon name="trash" />
        </button>
      </div>
    </article>
  );
}

export default function CartPage({ items, summary, freeShippingThreshold, onQuantityChange, onRemove, status }) {
  const checkoutDialog = useRef(null);
  const count = items.reduce((quantity, item) => quantity + item.quantity, 0);
  const canCheckout = count > 0 && items.every((item) => item.inStock !== false);
  const shippingCopy = `Free shipping on orders over ${money(freeShippingThreshold)}`;

  return (
    <main className="olive-cart" lang="en" dir="ltr">
      <header className="oc-hero">
        <div className="oc-wrap">
          <span className="oc-rule" aria-hidden="true" />
          <h1>Your Cart</h1>
          <p>Review your selected PC components before checkout.</p>
        </div>
      </header>
      <div className="oc-wrap oc-layout">
        <section className="oc-panel oc-items-panel" aria-labelledby="oc-cart-title">
          <div className="oc-panel-head">
            <h2 id="oc-cart-title">Cart Items ({count})</h2>
            <span className="oc-shipping"><Icon name="truck" />{shippingCopy}</span>
          </div>
          {items.length ? (
            <div className="oc-items">
              {items.map((item) => <CartItem key={item.cartKey} item={item} onQuantityChange={onQuantityChange} onRemove={onRemove} />)}
            </div>
          ) : (
            <div className="oc-empty">
              <Icon name="cart" size="lg" />
              <h3>Your cart is empty</h3>
              <p>Find the perfect components for your next build.</p>
              <Link className="oc-btn oc-btn-primary" to="/">Continue Shopping <Icon name="arrow" /></Link>
            </div>
          )}
          <p className="oc-status" role="status">{status}</p>
        </section>
        <aside className="oc-aside">
          <section className="oc-panel oc-summary" aria-labelledby="oc-summary-title">
            <h2 id="oc-summary-title">Order Summary</h2>
            <dl className="oc-totals">
              <div><dt>Subtotal ({count} {count === 1 ? "item" : "items"})</dt><dd>{money(summary.subtotal)}</dd></div>
              <div><dt>Shipping</dt><dd>{count && summary.shipping === 0 ? "Free" : money(summary.shipping)}</dd></div>
              <div><dt>Tax</dt><dd>{money(summary.tax)}</dd></div>
              <div className="oc-total"><dt>Total</dt><dd>{money(summary.total)}</dd></div>
            </dl>
            <div className="oc-actions">
              <button
                className="oc-btn oc-btn-primary"
                type="button"
                disabled={!canCheckout}
                aria-describedby="oc-checkout-status"
                onClick={() => checkoutDialog.current?.showModal()}
              >
                <Icon name="card" /> Proceed to Checkout <Icon name="arrow" />
              </button>
              <p id="oc-checkout-status" className="oc-checkout-status">Demo checkout. No payment will be charged.</p>
              <Link className="oc-btn oc-btn-secondary" to="/"><Icon name="back" /> Continue Shopping</Link>
            </div>
            <div className="oc-payment-block">
              <h3 id="oc-payment-title">Payment Methods</h3>
              <ul className="oc-payment" aria-labelledby="oc-payment-title">
                <li className="oc-payment-visa">Visa</li>
                <li className="oc-payment-mastercard" aria-label="Mastercard"><span aria-hidden="true" /></li>
                <li className="oc-payment-amex" aria-label="American Express">AMEX</li>
                <li className="oc-payment-paypal">PayPal</li>
              </ul>
            </div>
          </section>
        </aside>
      </div>
      <dialog ref={checkoutDialog} className="oc-checkout-dialog" aria-labelledby="oc-demo-title" aria-describedby="oc-demo-description">
        <span className="oc-checkout-mark"><Icon name="check" size="lg" /></span>
        <h2 id="oc-demo-title">Demo Payment Successful</h2>
        <p id="oc-demo-description">No payment was charged.</p>
        <form method="dialog">
          <button className="oc-btn oc-btn-primary" type="submit">Done</button>
        </form>
      </dialog>
    </main>
  );
}
