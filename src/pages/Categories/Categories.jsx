import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Categories.css';

export default function Categories() {
  const { categories, products } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get('cat') || '';
  const filtered = active ? products.filter(p => p.category === active) : products;
  const activeCategory = categories.find(c => c.slug === active);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>{activeCategory ? `${activeCategory.icon} ${activeCategory.name}` : 'All Categories'}</h1>
          <p>Browse products by category</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Categories</span>
          </div>
        </div>
      </div>
      <div className="container section-sm">
        <div className="category-tabs">
          <button className={`cat-tab${!active ? ' active' : ''}`} onClick={() => setSearchParams({})}>
            🌾 All
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              className={`cat-tab${active === c.slug ? ' active' : ''}`}
              onClick={() => setSearchParams({ cat: c.slug })}
            >
              {c.icon} {c.name}
              <span className="cat-tab-count">{c.productCount}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><div className="icon">📦</div><h3>No products in this category</h3></div>
        ) : (
          <>
            <p className="text-muted mb-3">{filtered.length} products found</p>
            <div className="grid-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
