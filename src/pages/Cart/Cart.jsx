import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useT } from '../../i18n/useT';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart } = useApp();
  const t = useT();

  if (cart.length === 0) {
    return (
      <div>
        <div className="page-hero"><div className="container"><h1>{t('cart_title')}</h1></div></div>
        <div className="empty-state section">
          <div className="icon">🛒</div>
          <h3>{t('cart_empty')}</h3>
          <p>{t('cart_empty_sub')}</p>
          <Link to="/products" className="btn btn-primary mt-2">{t('cart_browse')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>{t('cart_title')}</h1>
          <p>{cart.length} item(s)</p>
        </div>
      </div>
      <div className="container section-sm">
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-items-header flex-between mb-2">
              <h2>{t('cart_items_title')}</h2>
              <button className="btn btn-ghost btn-sm" onClick={clearCart}>
                <Trash2 size={14} /> {t('cart_clear')}
              </button>
            </div>
            {cart.map(item => (
              <div key={item.id} className="cart-item card card-body">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <Link to={`/products/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <p className="text-sm text-muted">{item.category} · {item.region}</p>
                  <p className="text-sm text-muted">{t('cart_by')} {item.farmerName}</p>
                </div>
                <div className="cart-item-qty">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={14} /></button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={14} /></button>
                </div>
                <div className="cart-item-price">
                  <strong>ETB {(item.price * item.qty).toFixed(0)}</strong>
                  <span className="text-sm text-muted">ETB {item.price}/{item.unit}</span>
                </div>
                <button className="btn btn-ghost btn-icon" onClick={() => removeFromCart(item.id)} aria-label="Remove">
                  <Trash2 size={16} style={{ color: 'var(--accent)' }} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary card card-body">
            <h3>{t('cart_summary')}</h3>
            <div className="summary-rows">
              {cart.map(item => (
                <div key={item.id} className="summary-row">
                  <span>{item.name} x{item.qty}</span>
                  <span>ETB {(item.price * item.qty).toFixed(0)}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider" />
            <div className="summary-row summary-total">
              <strong>{t('cart_total')}</strong>
              <strong className="text-primary">ETB {cartTotal.toFixed(0)}</strong>
            </div>
            <Link to="/checkout" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '1rem' }}>
              {t('cart_checkout')} <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="btn btn-ghost w-full mt-1" style={{ justifyContent: 'center' }}>
              <ShoppingBag size={16} /> {t('cart_continue')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
