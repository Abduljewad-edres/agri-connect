import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Sun, Moon, Menu, X, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useT } from '../../i18n/useT';
import { NAV_ITEMS } from './navItems';
import './Navbar.css';

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'am', label: 'አማርኛ' },
  { code: 'or', label: 'Afaan Oromo' },
];

export default function Navbar() {
  const { theme, toggleTheme, cartCount, wishlist, language, setLanguage } = useApp();
  const t = useT();
  const [openPath, setOpenPath] = useState(null);
  const [langOpenPath, setLangOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const open = openPath === pathname;
  const langOpen = langOpenPath === pathname;

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 10);
      setScrolledPastHero(window.scrollY > 520);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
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

  const headerClass = [
    'navbar',
    isHome ? 'navbar-home' : '',
    scrolled ? 'scrolled' : '',
    isHome && scrolledPastHero ? 'scrolled-past-hero' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass}>
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🌱</span>
          <span className="logo-text">AgriConnect</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-links">
          {NAV_ITEMS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          <div className="navbar-actions-pill">
            {/* Search toggle */}
            <button className="icon-btn" onClick={() => setSearchOpen(s => !s)} aria-label="Search">
              <Search size={19} />
            </button>
            {/* Language */}
            <div className="lang-wrap">
              <button className="icon-btn" onClick={() => setLangOpenPath(p => (p === pathname ? null : pathname))} aria-label="Language">
                <Globe size={19} />
              </button>
              {langOpen && (
                <div className="lang-dropdown">
                  {LANGS.map(l => (
                    <button key={l.code} className={language === l.code ? 'active' : ''} onClick={() => { setLanguage(l.code); setLangOpenPath(null); }}>
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme */}
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            {/* Wishlist */}
            <Link to="/wishlist" className="icon-btn badge-wrap" aria-label="Wishlist">
              <Heart size={19} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="icon-btn badge-wrap" aria-label="Cart">
              <ShoppingCart size={19} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </Link>

            {/* Mobile menu toggle */}
            <button className="icon-btn mobile-menu-btn" onClick={() => setOpenPath(p => (p === pathname ? null : pathname))} aria-label="Menu">
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

          {/* Admin */}
          <Link to="/dashboard" className="btn btn-primary btn-sm navbar-dashboard-btn">{t('nav_dashboard')}</Link>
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
          {NAV_ITEMS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpenPath(null)}>{t(l.key)}</NavLink>
          ))}
          <Link to="/cart" onClick={() => setOpenPath(null)}>{t('cart_title')} ({cartCount})</Link>
          <Link to="/dashboard" onClick={() => setOpenPath(null)}>{t('nav_dashboard')}</Link>
        </nav>
      )}
    </header>
  );
}
