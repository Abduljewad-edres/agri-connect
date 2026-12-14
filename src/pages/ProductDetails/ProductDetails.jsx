import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, MapPin, Calendar, User, ArrowLeft } from 'lucide-react';
import reviews from '../../data/reviews.json';
import { useApp } from '../../context/AppContext';
import ReviewCard from '../../components/ReviewCard/ReviewCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const { products, farmers, addToCart, toggleWishlist, isWishlisted } = useApp();
  const product = products.find(p => String(p.id) === String(id));
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="empty-state section">
        <div className="icon">🌾</div>
        <h3>Product not found</h3>
        <Link to="/products" className="btn btn-primary mt-2">Back to Products</Link>
      </div>
    );
  }

  const galleryImages = Array.isArray(product.images) && product.images.length > 0
    ? product.images.filter(Boolean)
    : (product.image ? [product.image] : []);
  const safeActiveImg = activeImg < galleryImages.length ? activeImg : 0;
  const mainImage = galleryImages[safeActiveImg] || product.image || '';

  const farmer = farmers.find(f => f.id === product.farmerId);
  const productReviews = reviews.filter(r => r.productId === product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discountedPrice = product.discount ? product.price * (1 - product.discount / 100) : product.price;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <span>{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container section-sm">
        <Link to="/products" className="btn btn-ghost btn-sm mb-3"><ArrowLeft size={16} /> Back to Products</Link>

        <div className="product-detail-grid">
          {/* Images */}
          <div className="product-images">
            <div className="main-image">
              {mainImage ? (
                <img src={mainImage} alt={product.name} />
              ) : (
                <div className="empty-state" style={{ padding: '3rem' }}>🌾</div>
              )}
              {product.discount > 0 && <span className="discount-badge">-{product.discount}%</span>}
            </div>
            {galleryImages.length > 1 && (
              <div className="image-thumbs">
                {galleryImages.map((img, i) => (
                  <button key={i} className={`thumb${safeActiveImg === i ? ' active' : ''}`} onClick={() => setActiveImg(i)}>
                    <img src={img} alt={`${product.name} ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-info">
            <span className="category-tag">{product.category}</span>
            <h1>{product.name}</h1>

            <div className="product-rating">
              <div className="stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span>{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="product-price-block">
              <span className="big-price">ETB {discountedPrice.toFixed(0)}</span>
              <span className="price-unit">/{product.unit}</span>
              {product.discount > 0 && <span className="old-price-big">ETB {product.price}</span>}
            </div>

            <div className="product-meta-grid">
              <div className="meta-item"><User size={14} /><span>Farmer: <strong>{product.farmerName}</strong></span></div>
              <div className="meta-item"><MapPin size={14} /><span>Region: <strong>{product.region}</strong></span></div>
              {product.harvestDate && <div className="meta-item"><Calendar size={14} /><span>Harvested: <strong>{product.harvestDate}</strong></span></div>}
              {product.expiryDate && <div className="meta-item"><Calendar size={14} /><span>Expires: <strong>{product.expiryDate}</strong></span></div>}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="qty-cart-row">
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => addToCart(product, qty)}
                disabled={!product.inStock}
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button
                className={`btn btn-ghost btn-icon${isWishlisted(product.id) ? ' wishlisted' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
              >
                <Heart size={20} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            {product.tags && (
              <div className="product-tags">
                {product.tags.map(tag => <span key={tag} className="tag">#{tag}</span>)}
              </div>
            )}

            <div className="stock-status">
              {product.inStock
                ? <span className="badge badge-green">✅ In Stock ({product.quantity} {product.unit} available)</span>
                : <span className="badge badge-red">❌ Out of Stock</span>}
            </div>
          </div>
        </div>

        {/* Farmer Info */}
        {farmer && (
          <div className="farmer-info-box card card-body mt-3">
            <h3>About the Farmer</h3>
            <div className="farmer-info-row">
              <img src={farmer.photo} alt={farmer.name} className="farmer-info-photo" />
              <div>
                <p className="font-bold">{farmer.name} — {farmer.farmName}</p>
                <p className="text-sm text-muted"><MapPin size={12} /> {farmer.region} · {farmer.experience} years experience</p>
                <p className="text-sm mt-1">{farmer.bio}</p>
                <Link to={`/farmers/${farmer.id}`} className="btn btn-outline btn-sm mt-2">View Full Profile</Link>
              </div>
            </div>
          </div>
        )}

        {/* Reviews */}
        {productReviews.length > 0 && (
          <div className="mt-3">
            <h2 className="mb-2">Customer Reviews</h2>
            <div className="grid-2">
              {productReviews.map(r => <ReviewCard key={r.id} review={r} />)}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-3">
            <h2 className="mb-2">Related Products</h2>
            <div className="grid-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
