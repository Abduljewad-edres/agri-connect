import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DashboardSettings() {
  const { settings, updateSettings } = useApp();
  const [s, setS] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setS(settings); }, [settings]);

  const set = key => e => {
    setS(prev => ({ ...prev, [key]: e.target.value }));
    setSaved(false);
  };

  const handleSave = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(s);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2 className="dash-page-title">Settings</h2>
      <form onSubmit={handleSave}>
        <div className="settings-grid">

          <div className="card card-body">
            <h3>Website Information</h3>
            <div className="form-group mt-2">
              <label>Site Name</label>
              <input value={s.siteName || ''} onChange={set('siteName')} />
            </div>
            <div className="form-group">
              <label>Tagline</label>
              <input value={s.tagline || ''} onChange={set('tagline')} />
            </div>
          </div>

          <div className="card card-body">
            <h3>Contact Information</h3>
            <div className="form-group mt-2">
              <label>Email</label>
              <input type="email" value={s.email || ''} onChange={set('email')} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={s.phone || ''} onChange={set('phone')} />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input value={s.address || ''} onChange={set('address')} />
            </div>
          </div>

          <div className="card card-body">
            <h3>Social Media</h3>
            <div className="form-group mt-2">
              <label>Facebook URL</label>
              <input value={s.facebook || ''} onChange={set('facebook')} />
            </div>
            <div className="form-group">
              <label>Telegram URL</label>
              <input value={s.telegram || ''} onChange={set('telegram')} />
            </div>
            <div className="form-group">
              <label>Twitter URL</label>
              <input value={s.twitter || ''} onChange={set('twitter')} />
            </div>
          </div>

          <div className="card card-body">
            <h3>Preferences</h3>
            <div className="form-group mt-2">
              <label>Default Language</label>
              <select value={s.language || 'en'} onChange={set('language')}>
                <option value="en">English</option>
                <option value="am">አማርኛ (Amharic)</option>
                <option value="or">Afaan Oromo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Default Theme</label>
              <select value={s.theme || 'light'} onChange={set('theme')}>
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            </div>
          </div>

        </div>

        <div className="flex gap-2 mt-3">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={16} /> {saving ? 'Saving...' : 'Save Settings'}
          </button>
          {saved && (
            <span className="badge badge-green" style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}>
              Saved — live on all pages!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
