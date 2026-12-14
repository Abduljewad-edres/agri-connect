import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search, ArrowRight, Users, ShoppingBag, Award, Leaf,
  Star, Shield, Truck, CheckCircle, Zap
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useT } from '../../i18n/useT';
import { NAV_ITEMS } from '../../components/Navbar/navItems';
import reviews from '../../data/reviews.json';
import ProductCard from '../../components/ProductCard/ProductCard';
import FarmerCard from '../../components/FarmerCard/FarmerCard';
import ReviewCard from '../../components/ReviewCard/ReviewCard';
import './Home.css';

export default function Home() {
  const { products, categories, farmers, settings } = useApp();
  const t = useT();
  const [searchQ, setSearchQ] = useState('');
  const navigate = useNavigate();

  const approvedFarmers = farmers.filter(f => f.status !== 'pending');
  const sortedProducts = [...products].sort((a, b) => Number(b.id) - Number(a.id));
  const featured   = sortedProducts.filter(p => p.featured).slice(0, 8);
  const seasonal   = sortedProducts.filter(p => p.seasonal).slice(0, 4);
  const topFarmers = approvedFarmers.slice(0, 3);
  const topReviews = reviews.slice(0, 3);

  const STATS = [
    { icon: <ShoppingBag size={24} />, value: '2,400+', label: t('stat_products')  },
    { icon: <Users size={24} />,       value: '850+',   label: t('stat_farmers')   },
    { icon: <Award size={24} />,       value: '12',     label: t('stat_regions')   },
    { icon: <Leaf size={24} />,        value: '15,000+',label: t('stat_buyers')    },
  ];

  const WHY_ITEMS = [
    { icon: '🌱', title: t('why_fresh_title'),    desc: t('why_fresh_desc')    },
    { icon: '💰', title: t('why_price_title'),    desc: t('why_price_desc')    },
    { icon: '🚚', title: t('why_delivery_title'), desc: t('why_delivery_desc') },
    { icon: '✅', title: t('why_verified_title'), desc: t('why_verified_desc') },
    { icon: '📱', title: t('why_easy_title'),     desc: t('why_easy_desc')     },
    { icon: '🤝', title: t('why_trusted_title'),  desc: t('why_trusted_desc') },
  ];

  const TRUST = [
    { icon: <Shield size={20} />,      label: 'Verified Farmers'    },
    { icon: <Truck size={20} />,       label: 'Fast Delivery'       },
    { icon: <Star size={20} />,        label: 'Quality Guaranteed'  },
    { icon: <CheckCircle size={20} />, label: 'Secure Payments'     },
    { icon: <Zap size={20} />,         label: 'Real-time Tracking'  },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) navigate(`/products?search=${encodeURIComponent(searchQ.trim())}`);
  };

  return (
    <div className="home">

      {/* ======================== HERO ======================== */}
      <section className="hero-section">
        <div className="hero-bg-img" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />

        {/* ambient orbs */}
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />

        {/* main content + circular orbital navbar */}
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              🌍 {settings.tagline || t('home_hero_sub')}
            </span>

            <h1>
              {t('home_hero_title').split('\n').map((line, i) =>
                i === 0
                  ? <span key={i}><em>{line}</em><br /></span>
                  : <span key={i}>{line}</span>
              )}
            </h1>

            <p>{t('home_hero_sub')}</p>

            <form className="hero-search" onSubmit={handleSearch}>
              <Search size={20} className="hero-search-icon" />
              <input
                type="text"
                placeholder={t('home_hero_search_placeholder')}
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                aria-label="Search products"
              />
              <button type="submit" className="btn btn-primary">
                {t('home_hero_search_btn')}
              </button>
            </form>

            <div className="hero-actions">
              <Link to="/products" className="btn-hero-primary">
                {t('home_hero_browse')} <ArrowRight size={18} />
              </Link>
              <Link to="/farmers" className="btn-hero-ghost">
                {t('home_hero_meet')}
              </Link>
            </div>
          </div>

          <nav className="hero-visual orbital-nav" aria-label="Primary circular navigation">
            <div className="hero-visual-inner orbital-wheel">
              <div className="hero-circle-ring" aria-hidden="true" />
              <div className="hero-circle-ring" aria-hidden="true" />
              <div className="hero-circle-ring" aria-hidden="true" />

              <div className="orbital-center-hub">
                <div className="orbital-hub-logo" aria-hidden="true">🌱</div>
                <div className="orbital-hub-title">AgriConnect</div>
                <div className="orbital-hub-meta">4.9 ★ · 240+ Orders</div>
              </div>

              {NAV_ITEMS.map(({ to, key, Icon }, index) => {
                const angleRad = ((-90 + (index * 360) / NAV_ITEMS.length) * Math.PI) / 180;
                const radiusPct = 42;
                const x = 50 + Math.cos(angleRad) * radiusPct;
                const y = 50 + Math.sin(angleRad) * radiusPct;
                return (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) => `orbital-nav-node${isActive ? ' active' : ''}`}
                    style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
                  >
                    <Icon size={15} className="orbital-node-icon" />
                    <span>{t(key)}</span>
                  </NavLink>
                );
              })}
            </div>
          </nav>
        </div>

        {/* scroll hint */}
        <div className="hero-scroll" aria-hidden="true">
          <div className="scroll-mouse" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ======================== STATS ======================== */}
      <section className="stats-section" aria-label="Platform statistics">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================== TRUST BADGES ======================== */}
      <section className="trust-section" aria-label="Trust indicators">
        <div className="container">
          <div className="trust-grid">
            {TRUST.map((item, i) => (
              <div key={i} className="trust-item">
                <div className="trust-icon">{item.icon}</div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CATEGORIES ======================== */}
      <section className="categories-section section" aria-labelledby="cat-heading">
        <div className="container">
          <div className="section-header">
            <span className="sh-eyebrow">🗂 Browse</span>
            <h2 id="cat-heading">{t('home_categories_title')}</h2>
            <div className="underline" />
            <p>{t('home_categories_sub')}</p>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/categories?cat=${cat.slug}`} className="cat-card">
                <div className="cat-icon-wrap">{cat.icon}</div>
                <span className="cat-name">{cat.name}</span>
                <span className="cat-count">{cat.productCount} {t('products_count')}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== FEATURED PRODUCTS ======================== */}
      <section className="featured-section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-top-bar">
            <div className="left-col">
              <span className="sh-eyebrow">⭐ Handpicked</span>
              <h2 id="featured-heading" style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem' }}>
                {t('home_featured_title')}
              </h2>
              <div className="section-header" style={{ textAlign: 'left', margin: 0 }}>
                <div className="underline" style={{ margin: '0.5rem 0 0' }} />
              </div>
            </div>
            <Link to="/products" className="btn btn-outline">
              {t('home_view_all')} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid-4">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ======================== SEASONAL ======================== */}
      {seasonal.length > 0 && (
        <section className="seasonal-section" aria-labelledby="seasonal-heading">
          <div className="container">
            <div className="seasonal-banner">
              <span className="seasonal-pill">🍂 In Season Now</span>
              <h2 id="seasonal-heading">{t('home_seasonal_title')}</h2>
              <p>{t('home_seasonal_sub')}</p>
            </div>
            <div className="grid-4">
              {seasonal.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* ======================== WHY CHOOSE ======================== */}
      <section className="why-section" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-header">
            <span className="sh-eyebrow">💡 Why Us</span>
            <h2 id="why-heading">{t('home_why_title')}</h2>
            <div className="underline" />
            <p>{t('home_why_sub')}</p>
          </div>
          <div className="why-grid">
            {WHY_ITEMS.map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon-wrap">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== TOP FARMERS ======================== */}
      <section className="farmers-section" aria-labelledby="farmers-heading">
        <div className="container">
          <div className="section-top-bar">
            <div className="left-col">
              <span className="sh-eyebrow">👨‍🌾 Our Farmers</span>
              <h2 id="farmers-heading" style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem' }}>
                {t('home_farmers_title')}
              </h2>
              <div className="section-header" style={{ textAlign: 'left', margin: 0 }}>
                <div className="underline" style={{ margin: '0.5rem 0 0' }} />
              </div>
            </div>
            <Link to="/farmers" className="btn btn-outline">
              {t('home_all_farmers')} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid-3">
            {topFarmers.map(f => <FarmerCard key={f.id} farmer={f} />)}
          </div>
        </div>
      </section>

      {/* ======================== TESTIMONIALS ======================== */}
      <section className="testimonials-section" aria-labelledby="reviews-heading">
        <div className="container">
          <div className="section-header">
            <span className="sh-eyebrow">💬 Testimonials</span>
            <h2 id="reviews-heading">{t('home_reviews_title')}</h2>
            <div className="underline" />
          </div>
          <div className="grid-3">
            {topReviews.map(r => <ReviewCard key={r.id} review={r} />)}
          </div>
        </div>
      </section>

      {/* ======================== CTA BANNER ======================== */}
      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="container cta-content">
          <h2 id="cta-heading">
            {t('home_cta_title').split(' ').map((word, i) =>
              i === 1 || i === 2
                ? <em key={i}>{word} </em>
                : <span key={i}>{word} </span>
            )}
          </h2>
          <p>{t('home_cta_sub')}</p>
          <div className="cta-actions">
            <Link to="/register" className="btn-cta-primary">
              {t('home_cta_register')} <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn-outline-white">
              {t('home_cta_learn')}
            </Link>
          </div>
          <div className="cta-features">
            {['Free to join', 'No hidden fees', 'Cancel anytime'].map((f, i) => (
              <span key={i} className="cta-feature">
                <span className="cta-feature-dot">✓</span> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
