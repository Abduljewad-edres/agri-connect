import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  const wishlisted = isWishlisted(product.id);
  const discountedPrice = product.discount ? product.price * (1 - product.discount / 100) : product.price;

  return (
    <div className="product-card card">
      <div className="product-card-img-wrap">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <button
          className={`wishlist-btn${wishlisted ? ' active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
        {product.discount > 0 && <span className="discount-badge">-{product.discount}%</span>}
        {product.featured && <span className="featured-badge">Featured</span>}
        {!product.inStock && <div className="out-of-stock-overlay">Out of Stock</div>}
      </div>

      <div className="card-body product-card-body">
        <div className="product-card-meta">
          <span className="category-tag">{product.category}</span>
          <span className="flex gap-1 text-sm text-muted"><MapPin size={12} />{product.region}</span>
        </div>

        <Link to={`/products/${product.id}`} className="product-card-title">
          {product.name}
        </Link>

        <div className="product-card-farmer text-sm text-muted">
          By {product.farmerName}
        </div>

        <div className="product-card-rating">
          <div className="stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <span className="text-sm text-muted">({product.reviewCount})</span>
        </div>

        <div className="product-card-footer">
          <div className="price-wrap">
            <span className="price">ETB {discountedPrice.toFixed(0)}</span>
            <span className="text-sm text-muted">/{product.unit}</span>
            {product.discount > 0 && <span className="old-price">ETB {product.price}</span>}
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
          >
            <ShoppingCart size={14} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
