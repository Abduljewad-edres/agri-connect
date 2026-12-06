import { useState } from 'react';
import { Search } from 'lucide-react';
import './SearchBar.css';

export default function SearchBar({ onSearch, placeholder = 'Search products, farmers, regions...' }) {
  const [q, setQ] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(q.trim());
  };
  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Search size={18} className="search-icon" />
      <input
        type="text"
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder={placeholder}
      />
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  );
}
