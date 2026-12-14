import { useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DEFAULT_IMG = 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80';

const INITIAL_FORM = {
  name: '',
  category: '',
  price: '',
  unit: 'kg',
  quantity: '',
  region: '',
  farmerName: '',
  description: '',
  inStock: true,
  image: '',
  placement: 'regular',
};

function getPlacement(product) {
  if (product.featured && product.seasonal) return 'both';
  if (product.featured) return 'featured';
  if (product.seasonal) return 'seasonal';
  return 'regular';
}

function getPlacementFlags(placement) {
  return {
    featured: placement === 'featured' || placement === 'both',
    seasonal: placement === 'seasonal' || placement === 'both',
  };
}

export default function DashboardProducts() {
  const { products, setProducts, categories } = useApp();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

  const [imagePreview, setImagePreview] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditing(null);
    setForm(INITIAL_FORM);
    setImagePreview('');
    setShowForm(true);
  };
  const openEdit = (p) => {
    const coverImage = p.image || (p.images && p.images[0]) || '';
    setEditing(p.id);
    setForm({ ...INITIAL_FORM, ...p, image: coverImage, placement: getPlacement(p) });
    setImagePreview(coverImage);
    setShowForm(true);
  };
  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) setProducts(prev => prev.filter(p => p.id !== id));
  };
  const handleSave = (e) => {
    e.preventDefault();
    const { placement, ...productFields } = form;
    const placementFlags = getPlacementFlags(placement);
    if (editing) {
      setProducts(prev => prev.map(p => {
        if (p.id !== editing) return p;
        const finalImage = productFields.image?.trim() || p.image || DEFAULT_IMG;
        const existingImages = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
        const updatedImages = finalImage !== p.image || existingImages.length === 0
          ? [finalImage, ...existingImages.filter(img => img !== p.image && img !== finalImage)]
          : existingImages;
        return {
          ...p,
          ...productFields,
          ...placementFlags,
          price: Number(productFields.price),
          quantity: Number(productFields.quantity),
          image: finalImage,
          images: updatedImages,
        };
      }));
    } else {
      const finalImage = productFields.image?.trim() || DEFAULT_IMG;
      setProducts(prev => [...prev, {
        ...productFields,
        ...placementFlags,
        id: Date.now(),
        price: Number(productFields.price),
        quantity: Number(productFields.quantity),
        rating: 0,
        reviewCount: 0,
        discount: 0,
        image: finalImage,
        images: [finalImage],
      }]);
    }
    setShowForm(false);
  };
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <div className="dash-toolbar">
        <h2 className="dash-page-title" style={{ margin: 0 }}>Products</h2>
        <div className="flex gap-2">
          <div className="search-wrap" style={{ minWidth: 220 }}>
            <Search size={16} className="search-icon" />
            <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.4rem' }} />
          </div>
          <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={14} /> Add Product</button>
        </div>
      </div>

      {showForm && (
        <div className="dash-modal-overlay">
          <div className="dash-modal card card-body">
            <h3>{editing ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleSave} style={{ marginTop: '1rem' }}>
              <div className="form-row">
                <div className="form-group"><label>Product Name *</label><input required value={form.name} onChange={set('name')} /></div>
                <div className="form-group">
                  <label>Category *</label>
                  <select required value={form.category} onChange={set('category')}>
                    <option value="">Select category</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.slug}>{c.icon} {c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Price (ETB) *</label><input type="number" required value={form.price} onChange={set('price')} /></div>
                <div className="form-group"><label>Unit *</label><input required value={form.unit} onChange={set('unit')} placeholder="kg, liter..." /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Quantity *</label><input type="number" required value={form.quantity} onChange={set('quantity')} /></div>
                <div className="form-group"><label>Region *</label><input required value={form.region} onChange={set('region')} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Farmer Name</label><input value={form.farmerName} onChange={set('farmerName')} /></div>
                <div className="form-group">
                  <label>Display Section</label>
                  <select value={form.placement} onChange={set('placement')}>
                    <option value="regular">Regular Product Only</option>
                    <option value="featured">Featured Products</option>
                    <option value="seasonal">Seasonal Products</option>
                    <option value="both">Both Featured &amp; Seasonal</option>
                  </select>
                </div>
              </div>
              <div className="form-group"><label>Description</label><textarea rows={3} value={form.description} onChange={set('description')} /></div>
              <div className="form-group">
                <label>Product Image URL</label>
                <input
                  placeholder="https://... (leave blank for default)"
                  value={form.image || ''}
                  onChange={e => { set('image')(e); setImagePreview(e.target.value); }}
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    onError={() => setImagePreview('')}
                    style={{ marginTop: '0.5rem', width: '100%', maxHeight: 160, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}
                  />
                )}
              </div>
              <div className="flex gap-2 mt-2">
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add Product'}</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card table-wrap">
        <table>
          <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Region</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td><img src={p.image} alt={p.name} style={{ width: 42, height: 42, borderRadius: 6, objectFit: 'cover' }} /></td>
                <td className="font-bold" style={{ fontSize: '0.88rem' }}>
                  <div>{p.name}</div>
                  {(p.featured || p.seasonal) && (
                    <div className="flex gap-1" style={{ marginTop: '0.25rem' }}>
                      {p.featured && <span className="badge badge-green" style={{ fontSize: '0.68rem' }}>Featured</span>}
                      {p.seasonal && <span className="badge badge-orange" style={{ fontSize: '0.68rem' }}>Seasonal</span>}
                    </div>
                  )}
                </td>
                <td><span className="badge badge-green">{p.category}</span></td>
                <td className="text-primary">ETB {p.price}</td>
                <td><span className={`badge badge-${p.inStock ? 'green' : 'red'}`}>{p.inStock ? 'In Stock' : 'Out'}</span></td>
                <td className="text-muted text-sm">{p.region}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}><Pencil size={13} /></button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="empty-state" style={{ padding: '2rem' }}><p>No products found</p></div>}
      </div>
    </div>
  );
}
