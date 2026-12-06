import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Sun, Moon, Menu, X, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useT } from '../../i18n/useT';
import './Navbar.css';

const NAV_KEYS = [
  { to: '/', key: 'nav_home' },
  { to: '/products', key: 'nav_products' },
  { to: '/categories', key: 'nav_categories' },
  { to: '/farmers', key: 'nav_farmers' },
  { to: '/articles', key: 'nav_articles' },
  { to: '/news', key: 'nav_news' },
  { to: '/track', key: 'nav_track' },
  { to: '/about', key: 'nav_about' },
  { to: '/contact', key: 'nav_contact' },
];

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'am', label: 'አማርኛ' },
  { code: 'or', label: 'Afaan Oromo' },
];

export default function Navbar() {
  const { theme, toggleTheme, cartCount, wishlist, language, setLanguage } = useApp();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQ.trim())}`);
      setSearchQ('');
      setSearchOpen(false);
    }
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🌱</span>
          <span className="logo-text">AgriConnect</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-links">
          {NAV_KEYS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          {/* Search toggle */}
          <button className="icon-btn" onClick={() => setSearchOpen(s => !s)} aria-label="Search">
            <Search size={20} />
          </button>
          {/* Language */}
          <div className="lang-wrap">
            <button className="icon-btn" onClick={() => setLangOpen(s => !s)} aria-label="Language">
              <Globe size={20} />
            </button>
            {langOpen && (
              <div className="lang-dropdown">
                {LANGS.map(l => (
                  <button key={l.code} className={language === l.code ? 'active' : ''} onClick={() => { setLanguage(l.code); setLangOpen(false); }}>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme */}
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Wishlist */}
          <Link to="/wishlist" className="icon-btn badge-wrap" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="icon-btn badge-wrap" aria-label="Cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </Link>

          {/* Admin */}
          <Link to="/dashboard" className="btn btn-primary btn-sm">{t('nav_dashboard')}</Link>

          {/* Mobile menu toggle */}
          <button className="icon-btn mobile-menu-btn" onClick={() => setOpen(s => !s)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="navbar-search-bar">
          <form onSubmit={handleSearch} className="container">
            <input autoFocus type="text" value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder={t('nav_search_placeholder')} />
            <button type="submit" className="btn btn-primary">{t('nav_search')}</button>
          </form>
        </div>
      )}

      {open && (
        <nav className="mobile-nav">
          {NAV_KEYS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>{t(l.key)}</NavLink>
          ))}
          <Link to="/cart" onClick={() => setOpen(false)}>{t('cart_title')} ({cartCount})</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)}>{t('nav_dashboard')}</Link>
        </nav>
      )}
    </header>
  );
}
