import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import regions from '../../data/regions.json';
import { useApp } from '../../context/AppContext';
import FarmerCard from '../../components/FarmerCard/FarmerCard';
import './Farmers.css';

export default function Farmers() {
  const { farmers } = useApp();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');

  const filtered = useMemo(() => {
    return farmers.filter(f => {
      if (f.status === 'pending') return false; // hide unapproved
      const matchSearch = !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.farmName.toLowerCase().includes(search.toLowerCase());
      const matchRegion = !region || f.region === region;
      return matchSearch && matchRegion;
    });
  }, [search, region, farmers]);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Our Farmers</h1>
          <p>Meet the dedicated farmers behind Ethiopia's freshest produce</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>Farmers</span></div>
        </div>
      </div>

      <div className="container section-sm">
        <div className="farmers-toolbar">
          <div className="search-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search farmers or farm name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select value={region} onChange={e => setRegion(e.target.value)}>
            <option value="">All Regions</option>
            {regions.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
          </select>
        </div>

        <p className="text-muted mb-3">{filtered.length} farmers found</p>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="icon">👨‍🌾</div>
            <h3>No farmers found</h3>
            <p>Try adjusting your search</p>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map(f => <FarmerCard key={f.id} farmer={f} />)}
          </div>
        )}
      </div>
    </div>
  );
}
