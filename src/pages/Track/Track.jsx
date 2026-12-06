import { useState } from 'react';
import { Search, Package, CheckCircle, Truck, Clock, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Track.css';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];

const STATUS_INFO = {
  pending:    { icon: <Clock size={22} />,       color: 'orange', label: 'Order Pending',    desc: 'Your order has been received and is awaiting confirmation.' },
  processing: { icon: <Package size={22} />,     color: 'blue',   label: 'Processing',       desc: 'Your order is being prepared and packed.' },
  shipped:    { icon: <Truck size={22} />,        color: 'blue',   label: 'Shipped',          desc: 'Your order is on its way to you.' },
  delivered:  { icon: <CheckCircle size={22} />,  color: 'green',  label: 'Delivered',        desc: 'Your order has been delivered successfully.' },
  cancelled:  { icon: <XCircle size={22} />,      color: 'red',    label: 'Cancelled',        desc: 'This order has been cancelled.' },
};

export default function Track() {
  const { orders } = useApp();
  const [input, setInput]   = useState('');
  const [order, setOrder]   = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = input.trim().toUpperCase();
    const found = orders.find(o => o.trackingNumber === q);
    if (found) { setOrder(found); setNotFound(false); }
    else        { setOrder(null); setNotFound(true); }
  };

  const stepIndex    = order ? STATUS_STEPS.indexOf(order.status) : -1;
  const statusInfo   = order ? STATUS_INFO[order.status] || STATUS_INFO.pending : null;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Track Your Order</h1>
          <p>Enter your tracking number to see the current status of your order</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>Track Order</span></div>
        </div>
      </div>

      <div className="container section-sm">
        <div className="track-search-wrap card card-body">
          <h3>Enter Tracking Number</h3>
          <p className="text-muted text-sm">You received your tracking number in the order confirmation screen after checkout.</p>
          <form onSubmit={handleSearch} className="track-form">
            <div className="track-input-wrap">
              <Search size={18} className="track-search-icon" />
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="e.g. AGR-7X3K2M"
                style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">Track</button>
          </form>
        </div>

        {notFound && (
          <div className="empty-state mt-3">
            <div className="icon">📦</div>
            <h3>Order not found</h3>
            <p>No order matches tracking number <strong>{input.toUpperCase()}</strong>. Please check and try again.</p>
          </div>
        )}

        {order && statusInfo && (
          <div className="track-result mt-3">
            {/* Status banner */}
            <div className={`track-status-banner track-status-${statusInfo.color}`}>
              {statusInfo.icon}
              <div>
                <p className="font-bold">{statusInfo.label}</p>
                <p className="text-sm">{statusInfo.desc}</p>
              </div>
            </div>

            {/* Progress bar (not shown for cancelled) */}
            {order.status !== 'cancelled' && (
              <div className="track-steps card card-body">
                {STATUS_STEPS.map((step, i) => (
                  <div key={step} className={`track-step${i <= stepIndex ? ' done' : ''}${i === stepIndex ? ' active' : ''}`}>
                    <div className="track-step-dot">
                      {i < stepIndex ? <CheckCircle size={16} /> : <span>{i + 1}</span>}
                    </div>
                    <div className="track-step-label">{STATUS_INFO[step].label}</div>
                    {i < STATUS_STEPS.length - 1 && <div className={`track-step-line${i < stepIndex ? ' done' : ''}`} />}
                  </div>
                ))}
              </div>
            )}

            {/* Order details */}
            <div className="track-details card card-body mt-2">
              <h3 style={{ marginBottom: '1rem' }}>Order Details</h3>
              <div className="track-detail-grid">
                <div><span className="text-muted text-sm">Tracking Number</span><p className="font-bold" style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>{order.trackingNumber}</p></div>
                <div><span className="text-muted text-sm">Buyer Name</span><p className="font-bold">{order.buyerName}</p></div>
                <div><span className="text-muted text-sm">Phone</span><p>{order.phone}</p></div>
                <div><span className="text-muted text-sm">Region</span><p>{order.region}</p></div>
                <div><span className="text-muted text-sm">Payment Method</span><p>{order.paymentMethod}</p></div>
                <div><span className="text-muted text-sm">Order Date</span><p>{new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
                <div><span className="text-muted text-sm">Total</span><p className="font-bold text-primary">ETB {order.total}</p></div>
                <div><span className="text-muted text-sm">Address</span><p>{order.address}</p></div>
              </div>

              <h4 style={{ margin: '1rem 0 0.5rem' }}>Items Ordered</h4>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead>
                  <tbody>
                    {order.items.map((item, i) => (
                      <tr key={i}>
                        <td className="font-bold text-sm">{item.name}</td>
                        <td className="text-sm">{item.qty}</td>
                        <td className="text-sm">ETB {item.price}</td>
                        <td className="text-sm text-primary">ETB {item.price * item.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
