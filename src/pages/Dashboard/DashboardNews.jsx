import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardNews() {
  const { news, setNews } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', category: '', source: '', excerpt: '', content: '' });

  const openAdd = () => { setEditing(null); setForm({ title: '', category: '', source: '', excerpt: '', content: '' }); setShowForm(true); };
  const openEdit = (n) => { setEditing(n.id); setForm({ ...n }); setShowForm(true); };
  const handleDelete = (id) => { if (window.confirm('Delete news?')) setNews(prev => prev.filter(n => n.id !== id)); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      setNews(prev => prev.map(n => n.id === editing ? { ...n, ...form } : n));
    } else {
      setNews(prev => [...prev, { ...form, id: Date.now(), date: new Date().toISOString().split('T')[0], image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80' }]);
    }
    setShowForm(false);
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <div className="dash-toolbar">
        <h2 className="dash-page-title" style={{ margin: 0 }}>News</h2>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={14} /> Add News</button>
      </div>

      {showForm && (
        <div className="dash-modal-overlay">
          <div className="dash-modal card card-body">
            <h3>{editing ? 'Edit News' : 'Add News'}</h3>
            <form onSubmit={handleSave} style={{ marginTop: '1rem' }}>
              <div className="form-group"><label>Title *</label><input required value={form.title} onChange={set('title')} /></div>
              <div className="form-row">
                <div className="form-group"><label>Category</label><input value={form.category} onChange={set('category')} /></div>
                <div className="form-group"><label>Source</label><input value={form.source} onChange={set('source')} /></div>
              </div>
              <div className="form-group"><label>Excerpt</label><textarea rows={2} value={form.excerpt} onChange={set('excerpt')} /></div>
              <div className="form-group"><label>Content</label><textarea rows={5} value={form.content} onChange={set('content')} /></div>
              <div className="flex gap-2 mt-2">
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add'}</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Source</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {news.map(n => (
              <tr key={n.id}>
                <td className="font-bold" style={{ fontSize: '0.88rem', maxWidth: 300 }}>{n.title}</td>
                <td><span className="badge badge-orange">{n.category}</span></td>
                <td className="text-sm text-muted">{n.source}</td>
                <td className="text-sm text-muted">{new Date(n.date).toLocaleDateString('en-GB')}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(n)}><Pencil size={13} /></button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(n.id)}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
