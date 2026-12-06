import { useApp } from '../../context/AppContext';

const MONTHLY = [
  { month: 'Feb', sales: 12400 },
  { month: 'Mar', sales: 18700 },
  { month: 'Apr', sales: 15300 },
  { month: 'May', sales: 21500 },
  { month: 'Jun', sales: 28900 },
  { month: 'Jul', sales: 33400 },
  { month: 'Aug', sales: 29800 },
];

const maxSales = Math.max(...MONTHLY.map(m => m.sales));

export default function DashboardReports() {
  const { products, orders, farmers } = useApp();
  const topProducts = [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5);
  const regionStats = orders.reduce((acc, o) => {
    acc[o.region] = (acc[o.region] || 0) + 1;
    return acc;
  }, {});

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      <h2 className="dash-page-title">Reports & Analytics</h2>

      <div className="dash-stat-grid" style={{ marginBottom: '2rem' }}>
        <div className="dash-stat-card">
          <div className="dash-stat-icon green">📈</div>
          <div className="dash-stat-info">
            <div className="dash-stat-value">ETB {totalRevenue.toLocaleString()}</div>
            <div className="dash-stat-label">Total Revenue</div>
          </div>
        </div>
        <div className="dash-stat-card">
          <div className="dash-stat-icon orange">📦</div>
          <div className="dash-stat-info">
            <div className="dash-stat-value">{orders.length}</div>
            <div className="dash-stat-label">Total Orders</div>
          </div>
        </div>
        <div className="dash-stat-card">
          <div className="dash-stat-icon blue">👨‍🌾</div>
          <div className="dash-stat-info">
            <div className="dash-stat-value">{farmers.length}</div>
            <div className="dash-stat-label">Active Farmers</div>
          </div>
        </div>
        <div className="dash-stat-card">
          <div className="dash-stat-icon red">⭐</div>
          <div className="dash-stat-info">
            <div className="dash-stat-value">{products.length}</div>
            <div className="dash-stat-label">Listed Products</div>
          </div>
        </div>
      </div>

      <div className="dash-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Monthly Sales Chart */}
        <div className="card card-body">
          <h3 className="mb-2">Monthly Sales (ETB)</h3>
          <div className="bar-chart">
            {MONTHLY.map(m => (
              <div key={m.month} className="bar-col">
                <div className="bar-label-top">{(m.sales / 1000).toFixed(0)}k</div>
                <div className="bar-fill" style={{ height: `${(m.sales / maxSales) * 150}px` }} />
                <div className="bar-label">{m.month}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Selling */}
        <div className="card card-body">
          <h3 className="mb-2">Best Selling Products</h3>
          {topProducts.map((p, i) => (
            <div key={p.id} className="report-row">
              <span className="report-rank">#{i + 1}</span>
              <img src={p.image} alt={p.name} style={{ width: 38, height: 38, borderRadius: 6, objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 700 }}>{p.name}</p>
                <p className="text-sm text-muted">{p.reviewCount} reviews · ETB {p.price}</p>
              </div>
              <span className="badge badge-green">{p.category}</span>
            </div>
          ))}
        </div>

        {/* Orders by Region */}
        <div className="card card-body">
          <h3 className="mb-2">Orders by Region</h3>
          {Object.entries(regionStats).map(([region, count]) => (
            <div key={region} className="region-stat-row">
              <span className="text-sm font-bold">{region}</span>
              <div className="region-bar-wrap">
                <div className="region-bar" style={{ width: `${(count / orders.length) * 100}%` }} />
              </div>
              <span className="text-sm text-muted">{count} order{count !== 1 ? 's' : ''}</span>
            </div>
          ))}
        </div>

        {/* Product Stats */}
        <div className="card card-body">
          <h3 className="mb-2">Product Statistics</h3>
          <div className="product-stat-list">
            <div className="product-stat-item">
              <span>In Stock</span>
              <strong className="text-primary">{products.filter(p => p.inStock).length}</strong>
            </div>
            <div className="product-stat-item">
              <span>Out of Stock</span>
              <strong style={{ color: 'var(--accent)' }}>{products.filter(p => !p.inStock).length}</strong>
            </div>
            <div className="product-stat-item">
              <span>Featured</span>
              <strong>{products.filter(p => p.featured).length}</strong>
            </div>
            <div className="product-stat-item">
              <span>Seasonal</span>
              <strong>{products.filter(p => p.seasonal).length}</strong>
            </div>
            <div className="product-stat-item">
              <span>With Discount</span>
              <strong>{products.filter(p => p.discount > 0).length}</strong>
            </div>
            <div className="product-stat-item">
              <span>Avg. Rating</span>
              <strong className="text-primary">⭐ {(products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
