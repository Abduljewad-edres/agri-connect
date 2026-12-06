import { Link } from 'react-router-dom';
import { MapPin, Star, CheckCircle } from 'lucide-react';
import './FarmerCard.css';

export default function FarmerCard({ farmer }) {
  return (
    <div className="farmer-card card">
      <div className="farmer-card-img-wrap">
        <img src={farmer.photo} alt={farmer.name} loading="lazy" />
        {farmer.verified && (
          <span className="verified-badge" title="Verified Farmer">
            <CheckCircle size={14} /> Verified
          </span>
        )}
      </div>
      <div className="card-body farmer-card-body">
        <h3 className="farmer-name">{farmer.name}</h3>
        <p className="farm-name">{farmer.farmName}</p>
        <div className="farmer-meta">
          <span className="flex gap-1 text-sm text-muted"><MapPin size={13} />{farmer.region}</span>
          <span className="flex gap-1 text-sm">
            <Star size={13} className="text-primary" fill="currentColor" />
            {farmer.rating}
          </span>
        </div>
        <p className="farmer-exp text-sm text-muted">{farmer.experience} years experience</p>
        <Link to={`/farmers/${farmer.id}`} className="btn btn-outline btn-sm w-full" style={{ marginTop: '0.75rem', justifyContent: 'center' }}>
          View Profile
        </Link>
      </div>
    </div>
  );
}
