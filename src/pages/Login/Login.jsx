import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Login.css';

export default function Login() {
  const { adminLogin, farmerLogin, showNotification } = useApp();
  const [form, setForm] = useState({ username: '', password: '', role: 'buyer' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (form.role === 'admin') {
        const ok = adminLogin(form.username, form.password);
        if (ok) { navigate('/dashboard'); }
        else { showNotification('Invalid admin credentials', 'error'); }
      } else {
        // buyer and farmer both use farmerLogin (checks both collections)
        const user = farmerLogin(form.username, form.password);
        if (user) {
          showNotification(`Welcome back, ${user.name}!`);
          navigate('/');
        } else {
          showNotification('Invalid username or password', 'error');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card card-body">
        <div className="auth-logo">🌱 AgriConnect</div>
        <h2>Welcome Back</h2>
        <p className="text-muted text-sm">Sign in to your account</p>

        <div className="role-tabs">
          {['buyer', 'farmer', 'admin'].map(r => (
            <button key={r} type="button" className={`role-tab${form.role === r ? ' active' : ''}`}
              onClick={() => setForm(f => ({ ...f, role: r, username: '', password: '' }))}>
              {r === 'buyer' ? '🛒 Buyer' : r === 'farmer' ? '👨‍🌾 Farmer' : '⚙️ Admin'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              required
              placeholder={form.role === 'admin' ? 'admin' : 'your username'}
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="pass-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                autoComplete="current-password"
              />
              <button type="button" className="pass-toggle" onClick={() => setShowPass(s => !s)}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '1rem' }} disabled={loading}>
            <LogIn size={16} /> {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="auth-footer">Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}
