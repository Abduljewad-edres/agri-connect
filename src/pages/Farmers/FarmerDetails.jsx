import { Link, useParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Star, ArrowLeft, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './FarmerDetails.css';

export default function FarmerDetails() {
  const { id } = useParams();
  const { farmers, products } = useApp();
  const farmer = farmers.find(f => f.id === Number(id));

  if (!farmer || farmer.status === 'pending') return (
    <div className="empty-state section">
      <div className="icon">👨‍🌾</div>
      <h3>Farmer not found</h3>
      <Link to="/farmers" className="btn btn-primary mt-2">Back to Farmers</Link>
    </div>
  );

  const farmerProducts = products.filter(p => farmer.products.includes(p.id));

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/farmers">Farmers</Link> / <span>{farmer.name}</span>
          </div>
        </div>
      </div>

      <div className="container section-sm">
        <Link to="/farmers" className="btn btn-ghost btn-sm mb-3"><ArrowLeft size={16} /> Back to Farmers</Link>

        <div className="farmer-profile card">
          <div className="farmer-profile-header">
            <img src={farmer.photo} alt={farmer.name} className="farmer-big-photo" />
            <div className="farmer-profile-info">
              <div className="flex gap-1 align-center">
                <h1>{farmer.name}</h1>
                {farmer.verified && <CheckCircle size={22} color="var(--primary)" title="Verified" />}
              </div>
              <p className="farm-name-big">{farmer.farmName}</p>
              <div className="farmer-meta">
                <span><MapPin size={14} /> {farmer.region}</span>
                <span>🌾 {farmer.experience} years experience</span>
                <span><Star size={14} fill="currentColor" style={{ color: '#f5a623' }} /> {farmer.rating} rating</span>
              </div>
              <p className="farmer-bio">{farmer.bio}</p>
              <div className="farmer-contacts">
                <a href={`tel:${farmer.contact}`} className="btn btn-outline btn-sm"><Phone size={14} /> {farmer.contact}</a>
                <a href={`mailto:${farmer.email}`} className="btn btn-ghost btn-sm"><Mail size={14} /> {farmer.email}</a>
              </div>
            </div>
          </div>
        </div>

        {farmer.farmPhotos && farmer.farmPhotos.length > 0 && (
          <div className="mt-3">
            <h2 className="mb-2">Farm Photos</h2>
            <div className="farm-gallery">
              {farmer.farmPhotos.map((src, i) => (
                <div key={i} className="farm-gallery-item">
                  <img src={src} alt={`${farmer.farmName} ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {farmerProducts.length > 0 && (
          <div className="mt-3">
            <h2 className="mb-2">Products by {farmer.name}</h2>
            <div className="grid-4">
              {farmerProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
