import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './Footer.css';

export default function Footer() {
  const { settings } = useApp();
  const [email, setEmail] = useState('');
  const [subbed, setSubbed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubbed(true); setEmail(''); }
  };

  const siteName = settings.siteName || 'AgriConnect';

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">🌱 {siteName}</Link>
            <p>Ethiopia's premier digital agriculture marketplace. Connecting farmers and buyers across 12 regions for a sustainable food system.</p>
            <div className="social-links">
              {settings.facebook && <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="soc-btn">f</a>}
              {settings.twitter  && <a href={settings.twitter}  target="_blank" rel="noreferrer" aria-label="Twitter"  className="soc-btn">𝕏</a>}
              {settings.telegram && <a href={settings.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="soc-btn"><Send size={13} /></a>}
            </div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {[['/', 'Home'], ['/products', 'Products'], ['/categories', 'Categories'], ['/farmers', 'Farmers'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              {['Cereals', 'Fruits', 'Vegetables', 'Coffee', 'Honey', 'Spices', 'Dairy', 'Poultry'].map(c => (
                <li key={c}><Link to={`/categories?cat=${c.toLowerCase()}`}>{c}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-list">
              {settings.address && <li><MapPin size={14} /><span>{settings.address}</span></li>}
              {settings.phone   && <li><Phone size={14} /><span>{settings.phone}</span></li>}
              {settings.email   && <li><Mail size={14} /><span>{settings.email}</span></li>}
            </ul>
            <h4 style={{ marginTop: '1.25rem' }}>Newsletter</h4>
            {subbed ? (
              <p className="sub-success">✅ Thanks for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} required />
                <button type="submit" className="btn btn-primary btn-sm">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container flex-between">
          <span>© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
          <div className="footer-bottom-links">
            <Link to="/about">Privacy</Link>
            <Link to="/about">Terms</Link>
            <Link to="/dashboard">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
