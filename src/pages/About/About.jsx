import { Link } from 'react-router-dom';
import './About.css';

const TEAM = [
  { name: 'Abebe Worku', role: 'CEO & Co-Founder', photo: 'https://randomuser.me/api/portraits/men/41.jpg' },
  { name: 'Hiwot Tesfaye', role: 'Head of Operations', photo: 'https://randomuser.me/api/portraits/women/33.jpg' },
  { name: 'Dawit Mengistu', role: 'Lead Developer', photo: 'https://randomuser.me/api/portraits/men/62.jpg' },
  { name: 'Sara Alemu', role: 'Marketing Director', photo: 'https://randomuser.me/api/portraits/women/55.jpg' },
];

const PARTNERS = ['🌍 FAO Ethiopia', '🏛️ Ministry of Agriculture', '🌱 GIZ Ethiopia', '🤝 World Bank Group', '☕ Ethiopian Coffee Auth.'];

const FAQ = [
  { q: 'How do I buy products?', a: 'Browse our products, add to cart, and checkout. We deliver across all Ethiopian regions.' },
  { q: 'How do I register as a farmer?', a: 'Click "Register", select "Farmer", fill your details and submit for verification.' },
  { q: 'Are all farmers verified?', a: 'Yes, our team verifies every farmer before they can list products on the platform.' },
  { q: 'What payment methods are accepted?', a: 'We accept Cash on Delivery, Telebirr Mobile Money, and Bank Transfer.' },
  { q: 'Can I return a product?', a: 'Yes, we have a 24-hour return policy for fresh products that don\'t meet quality standards.' },
];

export default function About() {
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>About AgriConnect</h1>
          <p>Ethiopia's premier digital agriculture marketplace</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>About</span></div>
        </div>
      </div>

      <div className="container section-sm">
        {/* Overview */}
        <div className="about-intro grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2>Connecting Farmers to Markets</h2>
            <p className="text-muted" style={{ lineHeight: 1.8, marginTop: '1rem' }}>
              AgriConnect is Ethiopia's leading digital marketplace for agricultural products. Founded in 2022, we bridge the gap between smallholder farmers and buyers across the country, enabling fair trade, transparent pricing, and sustainable food systems.
            </p>
            <p className="text-muted" style={{ lineHeight: 1.8, marginTop: '0.75rem' }}>
              Our platform serves over 850 verified farmers across all 12 regions, listing 2,400+ products ranging from cereals and coffee to honey, spices, and dairy products.
            </p>
            <Link to="/products" className="btn btn-primary mt-3">Explore Products</Link>
          </div>
          <div className="about-img-wrap">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80" alt="Farmers" style={{ borderRadius: 'var(--radius)', width: '100%' }} />
          </div>
        </div>

        {/* Mission Vision */}
        <div className="mvv-grid mt-3">
          <div className="mvv-card card card-body">
            <span className="mvv-icon">🎯</span>
            <h3>Our Mission</h3>
            <p>To empower Ethiopian farmers by connecting them directly with buyers, eliminating middlemen, and ensuring fair, transparent prices for agricultural products.</p>
          </div>
          <div className="mvv-card card card-body">
            <span className="mvv-icon">👁️</span>
            <h3>Our Vision</h3>
            <p>To become Africa's leading digital agriculture marketplace, enabling a sustainable and equitable food system that uplifts farming communities.</p>
          </div>
          <div className="mvv-card card card-body">
            <span className="mvv-icon">🏆</span>
            <h3>Our Objectives</h3>
            <p>Increase farmer income by 50%, reduce post-harvest losses, provide market data, and promote organic and sustainable farming practices across Ethiopia.</p>
          </div>
        </div>

        {/* Team */}
        <div className="section-sm">
          <div className="section-header"><h2>Our Team</h2><div className="underline" /></div>
          <div className="grid-4">
            {TEAM.map(m => (
              <div key={m.name} className="team-card card card-body text-center">
                <img src={m.photo} alt={m.name} className="team-photo" />
                <h4>{m.name}</h4>
                <p className="text-sm text-muted">{m.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Partners */}
        <div className="partners-section card card-body">
          <h3 className="text-center mb-2">Our Partners</h3>
          <div className="partners-list">
            {PARTNERS.map(p => <span key={p} className="partner-badge">{p}</span>)}
          </div>
        </div>

        {/* FAQ */}
        <div className="section-sm">
          <div className="section-header"><h2>Frequently Asked Questions</h2><div className="underline" /></div>
          <div className="faq-list">
            {FAQ.map((f, i) => (
              <div key={i} className="faq-item card card-body">
                <h4>❓ {f.q}</h4>
                <p className="text-muted" style={{ marginTop: '0.5rem' }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
