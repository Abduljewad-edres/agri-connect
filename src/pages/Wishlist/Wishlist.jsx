import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function Wishlist() {
  const { wishlist } = useApp();

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>My Wishlist</h1>
          <p>{wishlist.length} saved product{wishlist.length !== 1 ? 's' : ''}</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>Wishlist</span></div>
        </div>
      </div>

      <div className="container section-sm">
        {wishlist.length === 0 ? (
          <div className="empty-state">
            <div className="icon"><Heart size={56} /></div>
            <h3>Your wishlist is empty</h3>
            <p>Save products you love for easy access later</p>
            <Link to="/products" className="btn btn-primary mt-2">Browse Products</Link>
          </div>
        ) : (
          <div className="grid-4">
            {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
