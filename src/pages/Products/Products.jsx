import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import regions from '../../data/regions.json';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Products.css';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function Products() {
  const { products, categories } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sort, setSort] = useState('default');

  const searchQ = searchParams.get('search') || '';
  const catFilter = searchParams.get('cat') || '';
  const regionFilter = searchParams.get('region') || '';
  const [priceRange, setPriceRange] = useState([0, 500]);

  const updateParam = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    setSearchParams(p);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (searchQ) list = list.filter(p => p.name.toLowerCase().includes(searchQ.toLowerCase()) || p.farmerName.toLowerCase().includes(searchQ.toLowerCase()));
    if (catFilter) list = list.filter(p => p.category === catFilter);
    if (regionFilter) list = list.filter(p => p.region === regionFilter);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [searchQ, catFilter, regionFilter, priceRange, sort]);

  const clearFilters = () => {
    setSearchParams({});
    setPriceRange([0, 500]);
    setSort('default');
  };

  const hasFilters = searchQ || catFilter || regionFilter;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>All Products</h1>
          <p>Discover fresh agricultural products from Ethiopian farmers</p>
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>Products</span>
          </div>
        </div>
      </div>

      <div className="container products-layout section-sm">
        {/* Sidebar */}
        <aside className={`products-sidebar${sidebarOpen ? ' open' : ''}`}>
          <div className="sidebar-header">
            <h3><Filter size={16} /> Filters</h3>
            {hasFilters && <button className="btn btn-sm btn-ghost" onClick={clearFilters}><X size={14} /> Clear</button>}
            <button className="sidebar-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select value={catFilter} onChange={e => updateParam('cat', e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.slug}>{c.icon} {c.name}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label>Region</label>
            <select value={regionFilter} onChange={e => updateParam('region', e.target.value)}>
              <option value="">All Regions</option>
              {regions.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label>Max Price: ETB {priceRange[1]}</label>
            <input type="range" min={0} max={500} value={priceRange[1]}
              onChange={e => setPriceRange([0, Number(e.target.value)])}
              style={{ padding: 0, border: 'none', cursor: 'pointer' }}
            />
            <div className="price-range-labels">
              <span>ETB 0</span><span>ETB 500</span>
            </div>
          </div>

          <div className="filter-group">
            <label>Availability</label>
            <div className="checkbox-group">
              <label className="checkbox-label"><input type="checkbox" defaultChecked /> In Stock</label>
              <label className="checkbox-label"><input type="checkbox" /> Out of Stock</label>
            </div>
          </div>

          <div className="filter-group">
            <label>Rating</label>
            <div className="checkbox-group">
              {[5, 4, 3].map(r => (
                <label key={r} className="checkbox-label">
                  <input type="checkbox" />
                  {'⭐'.repeat(r)} & up
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="products-main">
          <div className="products-toolbar">
            <div className="flex gap-2">
              <button className="btn btn-ghost btn-sm sidebar-toggle-btn" onClick={() => setSidebarOpen(true)}>
                <SlidersHorizontal size={16} /> Filters
              </button>
              {searchQ && <span className="text-sm text-muted">Results for: <strong>"{searchQ}"</strong></span>}
            </div>
            <div className="flex gap-2 toolbar-right">
              <span className="text-sm text-muted">{filtered.length} products</span>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: 'auto' }}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🌾</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query</p>
              <button className="btn btn-primary mt-2" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="grid-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}
