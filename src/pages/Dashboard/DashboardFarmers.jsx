import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import PhotoPicker from '../../components/PhotoPicker/PhotoPicker';
import FarmPhotos from '../../components/FarmPhotos/FarmPhotos';

export default function DashboardFarmers() {
  const { farmers, setFarmers } = useApp();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '', farmName: '', region: '', experience: '',
    contact: '', email: '', bio: '', verified: false, photo: '',
  });
  const [farmPhotos, setFarmPhotos] = useState([]);

  const filtered = farmers.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.region.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', farmName: '', region: '', experience: '', contact: '', email: '', bio: '', verified: false, photo: '', username: '', password: '' });
    setFarmPhotos([]);
    setShowForm(true);
  };

  const openEdit = (f) => { setEditing(f.id); setForm({ ...f, photo: f.photo || '', password: '' }); setFarmPhotos(f.farmPhotos || []); setShowForm(true); };

  const handleDelete = (id) => {
    if (window.confirm('Delete this farmer?')) setFarmers(prev => prev.filter(f => f.id !== id));
  };

  const toggleApproval = (f) => {
    const next = f.status === 'approved' ? 'pending' : 'approved';
    setFarmers(prev => prev.map(item =>
      item.id === f.id ? { ...item, status: next, verified: next === 'approved' } : item
    ));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      setFarmers(prev => prev.map(f => {
        if (f.id !== editing) return f;
        const updated = { ...f, ...form, experience: Number(form.experience), farmPhotos };
        if (!form.password) updated.password = f.password;
        return updated;
      }));
    } else {
      setFarmers(prev => [...prev, {
        ...form,
        id: Date.now(),
        experience: Number(form.experience),
        products: [],
        rating: 4.0,
        status: 'approved',
        farmPhotos,
        photo: form.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=4caf50&color=fff`,
        joinedDate: new Date().toISOString().split('T')[0],
      }]);
    }
    setShowForm(false);
  };

  const set = k => e => setForm(f => ({
    ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
  }));

  return (
    <div>
      <div className="dash-toolbar">
        <h2 className="dash-page-title" style={{ margin: 0 }}>Farmers</h2>
        <div className="flex gap-2">
          <div className="search-wrap" style={{ minWidth: 220 }}>
            <Search size={16} className="search-icon" />
            <input
              placeholder="Search farmers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '2.4rem' }}
            />
          </div>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <Plus size={14} /> Add Farmer
          </button>
        </div>
      </div>

      {showForm && (
        <div className="dash-modal-overlay">
          <div className="dash-modal card card-body">
            <h3>{editing ? 'Edit Farmer' : 'Add New Farmer'}</h3>
            <form onSubmit={handleSave} style={{ marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <PhotoPicker value={form.photo} onChange={val => setForm(f => ({ ...f, photo: val }))} size={90} />
              </div>
              <div className="form-row">
                <div className="form-group"><label>Full Name *</label><input required value={form.name} onChange={set('name')} /></div>
                <div className="form-group"><label>Farm Name *</label><input required value={form.farmName} onChange={set('farmName')} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Region *</label><input required value={form.region} onChange={set('region')} /></div>
                <div className="form-group"><label>Experience (years)</label><input type="number" value={form.experience} onChange={set('experience')} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Phone</label><input value={form.contact} onChange={set('contact')} /></div>
                <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={set('email')} /></div>
              </div>
              <div className="form-group"><label>Bio</label><textarea rows={3} value={form.bio} onChange={set('bio')} /></div>
              <FarmPhotos value={farmPhotos} onChange={setFarmPhotos} />
              <div className="form-row">
                <div className="form-group">
                  <label>Username *</label>
                  <input required placeholder="Login username" value={form.username || ''} onChange={set('username')} />
                </div>
                <div className="form-group">
                  <label>Password *</label>
                  <input type="password" required={!editing} placeholder={editing ? '(unchanged)' : 'Set password'} value={form.password || ''} onChange={set('password')} />
                </div>
              </div>
              <label className="checkbox-label flex gap-1" style={{ marginBottom: '1rem' }}>
                <input type="checkbox" checked={form.verified} onChange={set('verified')} /> Verified Farmer
              </label>
              <div className="flex gap-2">
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add Farmer'}</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Photo</th><th>Name</th><th>Farm</th>
              <th>Region</th><th>Exp.</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(f => (
              <tr key={f.id}>
                <td>
                  <img src={f.photo} alt={f.name}
                    style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }} />
                </td>
                <td className="font-bold" style={{ fontSize: '0.88rem' }}>{f.name}</td>
                <td className="text-sm text-muted">{f.farmName}</td>
                <td className="text-sm">{f.region}</td>
                <td className="text-sm">{f.experience} yrs</td>
                <td>
                  <button
                    onClick={() => toggleApproval(f)}
                    className={`badge badge-${f.status === 'approved' || f.verified ? 'green' : 'orange'}`}
                    style={{ border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {f.status === 'approved' || f.verified
                      ? <><CheckCircle size={12} /> Approved</>
                      : <><Clock size={12} /> Pending</>}
                  </button>
                </td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(f)}><Pencil size={13} /></button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(f.id)}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="empty-state" style={{ padding: '2rem' }}><p>No farmers found</p></div>
        )}
      </div>
    </div>
  );
}
