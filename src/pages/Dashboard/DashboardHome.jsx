import { Star } from 'lucide-react';
import './DashboardHome.css';
import { useApp } from '../../context/AppContext';

export default function DashboardHome() {
  const { products, farmers, buyers, orders } = useApp();

  const STATS = [
    { label: 'Total Products', value: products.length, icon: '📦', color: 'green' },
    { label: 'Total Farmers', value: farmers.length, icon: '👨‍🌾', color: 'orange' },
    { label: 'Total Buyers', value: buyers.length, icon: '🛒', color: 'blue' },
    { label: 'Total Orders', value: orders.length, icon: '📋', color: 'red' },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div>
      <h2 className="dash-page-title">Dashboard Overview</h2>

      <div className="dash-stat-grid">
        {STATS.map(s => (
          <div key={s.label} className="dash-stat-card">
            <div className={`dash-stat-icon ${s.color}`}>{s.icon}</div>
            <div className="dash-stat-info">
              <div className="dash-stat-value">{s.value}</div>
              <div className="dash-stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-grid-2">
        {/* Recent Orders */}
        <div className="card card-body">
          <h3 className="mb-2">Recent Orders</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Buyer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(o => (
                  <tr key={o.id}>
                    <td>#ORD-{o.id.toString().padStart(4, '0')}</td>
                    <td>{o.buyerName}</td>
                    <td className="text-primary">ETB {o.total}</td>
                    <td><span className={`badge badge-${o.status === 'delivered' ? 'green' : o.status === 'pending' ? 'orange' : 'blue'}`}>{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="card card-body">
          <h3 className="mb-2">Top Rated Products</h3>
          <div className="dash-product-list">
            {products.sort((a, b) => b.rating - a.rating).slice(0, 5).map(p => (
              <div key={p.id} className="dash-product-row">
                <img src={p.image} alt={p.name} />
                <div>
                  <p className="font-bold" style={{ fontSize: '0.88rem' }}>{p.name}</p>
                  <p className="text-sm text-muted">{p.category} · ETB {p.price}</p>
                </div>
                <div className="flex gap-1 text-sm" style={{ color: '#f5a623', marginLeft: 'auto' }}>
                  <Star size={14} fill="currentColor" /> {p.rating}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
