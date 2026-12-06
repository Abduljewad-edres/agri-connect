import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardArticles() {
  const { articles, setArticles } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', category: '', author: '', excerpt: '', content: '' });

  const openAdd = () => { setEditing(null); setForm({ title: '', category: '', author: '', excerpt: '', content: '' }); setShowForm(true); };
  const openEdit = (a) => { setEditing(a.id); setForm({ ...a }); setShowForm(true); };
  const handleDelete = (id) => { if (window.confirm('Delete article?')) setArticles(prev => prev.filter(a => a.id !== id)); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editing) {
      setArticles(prev => prev.map(a => a.id === editing ? { ...a, ...form } : a));
    } else {
      setArticles(prev => [...prev, { ...form, id: Date.now(), date: new Date().toISOString().split('T')[0], image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80', tags: [] }]);
    }
    setShowForm(false);
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <div className="dash-toolbar">
        <h2 className="dash-page-title" style={{ margin: 0 }}>Articles</h2>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={14} /> Add Article</button>
      </div>

      {showForm && (
        <div className="dash-modal-overlay">
          <div className="dash-modal card card-body">
            <h3>{editing ? 'Edit Article' : 'Add Article'}</h3>
            <form onSubmit={handleSave} style={{ marginTop: '1rem' }}>
              <div className="form-group"><label>Title *</label><input required value={form.title} onChange={set('title')} /></div>
              <div className="form-row">
                <div className="form-group"><label>Category</label><input value={form.category} onChange={set('category')} /></div>
                <div className="form-group"><label>Author</label><input value={form.author} onChange={set('author')} /></div>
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
          <thead><tr><th>Title</th><th>Category</th><th>Author</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {articles.map(a => (
              <tr key={a.id}>
                <td className="font-bold" style={{ fontSize: '0.88rem', maxWidth: 280 }}>{a.title}</td>
                <td><span className="badge badge-green">{a.category}</span></td>
                <td className="text-sm text-muted">{a.author}</td>
                <td className="text-sm text-muted">{new Date(a.date).toLocaleDateString('en-GB')}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(a)}><Pencil size={13} /></button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}><Trash2 size={13} /></button>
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
