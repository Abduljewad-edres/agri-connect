import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardCategories() {
  const { categories, setCategories } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', icon: '', slug: '', productCount: 0 });

  const openAdd = () => { setEditing(null); setForm({ name: '', icon: '', slug: '', productCount: 0 }); setShowForm(true); };
  const openEdit = (c) => { setEditing(c.id); setForm({ ...c }); setShowForm(true); };
  const handleDelete = (id) => { if (window.confirm('Delete category?')) setCategories(prev => prev.filter(c => c.id !== id)); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      setCategories(prev => prev.map(c => c.id === editing ? { ...c, ...form } : c));
    } else {
      setCategories(prev => [...prev, { ...form, id: Date.now(), productCount: Number(form.productCount) }]);
    }
    setShowForm(false);
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <div className="dash-toolbar">
        <h2 className="dash-page-title" style={{ margin: 0 }}>Categories</h2>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={14} /> Add Category</button>
      </div>

      {showForm && (
        <div className="dash-modal-overlay">
          <div className="dash-modal card card-body">
            <h3>{editing ? 'Edit Category' : 'Add Category'}</h3>
            <form onSubmit={handleSave} style={{ marginTop: '1rem' }}>
              <div className="form-row">
                <div className="form-group"><label>Name *</label><input required value={form.name} onChange={set('name')} /></div>
                <div className="form-group"><label>Icon (emoji)</label><input value={form.icon} onChange={set('icon')} placeholder="🌾" /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Slug *</label><input required value={form.slug} onChange={set('slug')} placeholder="cereals" /></div>
                <div className="form-group"><label>Product Count</label><input type="number" value={form.productCount} onChange={set('productCount')} /></div>
              </div>
              <div className="flex gap-2 mt-2">
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add'}</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="categories-cards">
        {categories.map(c => (
          <div key={c.id} className="cat-dash-card card card-body">
            <span className="cat-dash-icon">{c.icon}</span>
            <div style={{ flex: 1 }}>
              <p className="font-bold">{c.name}</p>
              <p className="text-sm text-muted">{c.productCount} products · /{c.slug}</p>
            </div>
            <div className="flex gap-1">
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}><Pencil size={13} /></button>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
