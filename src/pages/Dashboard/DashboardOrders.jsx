import { useState } from 'react';
import { FileImage, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const STATUS_OPTIONS = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function DashboardOrders() {
  const { orders, setOrders } = useApp();
  const [receiptModal, setReceiptModal] = useState(null); // holds the receipt object

  const changeStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const cancelOrder = (id) => {
    if (window.confirm('Cancel this order?')) changeStatus(id, 'cancelled');
  };

  return (
    <div>
      <h2 className="dash-page-title">Orders</h2>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Order ID</th><th>Buyer</th><th>Items</th><th>Total</th><th>Payment</th><th>Receipt</th><th>Region</th><th>Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td className="font-bold text-sm">#{o.id}</td>
                <td className="text-sm">{o.buyerName}</td>
                <td className="text-sm text-muted">{o.items.length} item(s)</td>
                <td className="text-primary font-bold">ETB {o.total}</td>
                <td className="text-sm text-muted">{o.paymentMethod}</td>
                <td>
                  {o.receipt ? (
                    <button className="btn btn-ghost btn-sm" onClick={() => setReceiptModal(o.receipt)} title="View Receipt">
                      <FileImage size={15} style={{ color: 'var(--primary)' }} /> View
                    </button>
                  ) : (
                    <span className="text-muted text-sm">—</span>
                  )}
                </td>
                <td className="text-sm">{o.region}</td>
                <td className="text-sm text-muted">{new Date(o.date).toLocaleDateString('en-GB')}</td>
                <td>
                  <select
                    value={o.status}
                    onChange={e => changeStatus(o.id, e.target.value)}
                    style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem', width: 'auto' }}
                  >
                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td>
                  {o.status !== 'cancelled' && o.status !== 'delivered' && (
                    <button className="btn btn-danger btn-sm" onClick={() => cancelOrder(o.id)}>Cancel</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <div className="empty-state" style={{ padding: '2rem' }}><p>No orders yet</p></div>}
      </div>

      {receiptModal && (
        <div className="dash-modal-overlay" onClick={() => setReceiptModal(null)}>
          <div className="dash-modal card card-body" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <div className="flex-between mb-2">
              <h3>Payment Receipt</h3>
              <button className="btn btn-ghost btn-icon" onClick={() => setReceiptModal(null)}><X size={18} /></button>
            </div>
            <p className="text-sm text-muted mb-2">{receiptModal.name}</p>
            {receiptModal.dataUrl && (
              receiptModal.name?.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                <img src={receiptModal.dataUrl} alt="Payment receipt" style={{ width: '100%', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }} />
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--bg)', borderRadius: 'var(--radius-sm)' }}>
                  <FileImage size={48} style={{ color: 'var(--primary)' }} />
                  <p className="text-sm mt-1">
                    <a href={receiptModal.dataUrl} download={receiptModal.name} className="text-primary">Download Receipt</a>
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
