import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Loader } from 'lucide-react';
import regions from '../../data/regions.json';
import { useApp } from '../../context/AppContext';
import PhotoPicker from '../../components/PhotoPicker/PhotoPicker';
import FarmPhotos from '../../components/FarmPhotos/FarmPhotos';
import '../Login/Login.css';

export default function Register() {
  const { registerFarmer, registerBuyer, showNotification } = useApp();
  const [role, setRole]       = useState('buyer');
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto]     = useState('');
  const [farmPhotos, setFarmPhotos] = useState([]);
  const [form, setForm]       = useState({
    name: '', email: '', phone: '', region: '', farmName: '', username: '', password: '', confirm: '',
  });
  const navigate = useNavigate();

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      showNotification('Passwords do not match', 'error');
      return;
    }
    if (role === 'farmer') {
      setLoading(true);
      try {
        await registerFarmer({ ...form, photo, farmPhotos });
        navigate('/login');
      } catch (err) {
        showNotification('Registration failed. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(true);
      try {
        await registerBuyer(form);
        navigate('/login');
      } catch (err) {
        showNotification('Registration failed. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card card-body">
        <div className="auth-logo">🌱 AgriConnect</div>
        <h2>Create Account</h2>
        <p className="text-muted text-sm">Join thousands of farmers and buyers</p>

        <div className="role-tabs">
          {['buyer', 'farmer'].map(r => (
            <button key={r} type="button" className={`role-tab${role === r ? ' active' : ''}`} onClick={() => setRole(r)}>
              {r === 'buyer' ? '🛒 Register as Buyer' : '👨‍🌾 Register as Farmer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {role === 'farmer' && (
            <div style={{ display: 'flex', justifyContent: 'center', margin: '0.75rem 0 1.25rem' }}>
              <PhotoPicker value={photo} onChange={setPhoto} size={90} />
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input required placeholder="Abebe Girma" value={form.name} onChange={set('name')} />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input required placeholder="+251 9XX XXX XXX" value={form.phone} onChange={set('phone')} />
            </div>
          </div>
          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" required placeholder="you@example.com" value={form.email} onChange={set('email')} />
          </div>
          <div className="form-group">
            <label>Username *</label>
            <input required placeholder="Choose a unique username" value={form.username} onChange={set('username')} autoComplete="username" />
          </div>

          {role === 'farmer' && (
            <>
              <div className="form-group">
                <label>Farm Name *</label>
                <input required placeholder="Your Farm Name" value={form.farmName} onChange={set('farmName')} />
              </div>
              <div className="form-group">
                <label>Region *</label>
                <select required value={form.region} onChange={set('region')}>
                  <option value="">Select Region</option>
                  {regions.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                </select>
              </div>
              <FarmPhotos value={farmPhotos} onChange={setFarmPhotos} />
            </>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Password *</label>
              <input type="password" required placeholder="••••••••" value={form.password} onChange={set('password')} />
            </div>
            <div className="form-group">
              <label>Confirm Password *</label>
              <input type="password" required placeholder="••••••••" value={form.confirm} onChange={set('confirm')} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '1rem' }} disabled={loading}>
            {loading
              ? <><Loader size={16} className="spin" /> Registering...</>
              : <><UserPlus size={16} /> Create Account</>}
          </button>
        </form>

        <p className="auth-footer">Already have an account? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
}
