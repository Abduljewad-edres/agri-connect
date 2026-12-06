import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './AdminLogin.css';

export default function AdminLogin() {
  const { adminLogin } = useApp();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/dashboard');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card card card-body">
        <div className="admin-login-icon">
          <ShieldCheck size={40} color="var(--primary)" />
        </div>
        <h2>Admin Access</h2>
        <p className="text-muted text-sm">Enter your credentials to access the dashboard</p>

        <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
          <div className="form-group">
            <label>Username</label>
            <input
              required
              autoFocus
              autoComplete="username"
              placeholder="admin"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="pass-wrap">
              <input
                required
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
              />
              <button type="button" className="pass-toggle" onClick={() => setShowPass(s => !s)} aria-label="Toggle password">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && <p className="admin-error">{error}</p>}

          <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
            <ShieldCheck size={16} /> Sign In to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
