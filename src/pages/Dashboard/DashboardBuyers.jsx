import { useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardBuyers() {
  const { buyers } = useApp();
  const [search, setSearch] = useState('');

  const filtered = buyers.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    (b.region || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="dash-toolbar">
        <h2 className="dash-page-title" style={{ margin: 0 }}>Buyers</h2>
        <div className="search-wrap" style={{ minWidth: 240 }}>
          <Search size={16} className="search-icon" />
          <input placeholder="Search buyers..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.4rem' }} />
        </div>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Region</th><th>Username</th><th>Orders</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {filtered.map(b => (
              <tr key={b.id}>
                <td className="text-muted text-sm">{b.id}</td>
                <td className="font-bold" style={{ fontSize: '0.88rem' }}>
                  {b.name}
                  {b.username && <span className="badge badge-green" style={{ marginLeft: 6, fontSize: '0.7rem' }}>Registered</span>}
                </td>
                <td className="text-sm text-muted">{b.email}</td>
                <td className="text-sm">{b.phone}</td>
                <td className="text-sm">{b.region || '—'}</td>
                <td className="text-sm text-muted">{b.username || '—'}</td>
                <td><span className="badge badge-blue">{b.totalOrders || 0}</span></td>
                <td className="text-sm text-muted">{b.joinedDate ? new Date(b.joinedDate).toLocaleDateString('en-GB') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="empty-state" style={{ padding: '2rem' }}><p>No buyers found</p></div>}
      </div>
    </div>
  );
}
