import { useState } from 'react';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Users, ShoppingCart, ClipboardList,
  Tag, Newspaper, FileText, BarChart2, Settings, LogOut, X, Menu
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import DashboardHome from './DashboardHome';
import DashboardProducts from './DashboardProducts';
import DashboardFarmers from './DashboardFarmers';
import DashboardBuyers from './DashboardBuyers';
import DashboardOrders from './DashboardOrders';
import DashboardCategories from './DashboardCategories';
import DashboardNews from './DashboardNews';
import DashboardArticles from './DashboardArticles';
import DashboardReports from './DashboardReports';
import DashboardSettings from './DashboardSettings';
import './Dashboard.css';

const NAV = [
  { to: '/dashboard', end: true, icon: <LayoutDashboard size={18} />, label: 'Overview' },
  { to: '/dashboard/products',   icon: <Package size={18} />,       label: 'Products' },
  { to: '/dashboard/farmers',    icon: <Users size={18} />,          label: 'Farmers' },
  { to: '/dashboard/buyers',     icon: <ShoppingCart size={18} />,   label: 'Buyers' },
  { to: '/dashboard/orders',     icon: <ClipboardList size={18} />,  label: 'Orders' },
  { to: '/dashboard/categories', icon: <Tag size={18} />,            label: 'Categories' },
  { to: '/dashboard/news',       icon: <Newspaper size={18} />,      label: 'News' },
  { to: '/dashboard/articles',   icon: <FileText size={18} />,       label: 'Articles' },
  { to: '/dashboard/reports',    icon: <BarChart2 size={18} />,      label: 'Reports' },
  { to: '/dashboard/settings',   icon: <Settings size={18} />,       label: 'Settings' },
];

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('isAdmin');
    navigate('/admin-login');
  }

  return (
    <div className="dashboard-layout">
      {open && <div className="dash-overlay" onClick={() => setOpen(false)} />}

      <aside className={`dash-sidebar${open ? ' open' : ''}`}>
        <div className="dash-logo">
          AgriConnect
          <button className="dash-close-btn icon-btn" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <nav className="dash-nav">
          {NAV.map(n => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) => `dash-nav-item${isActive ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {n.icon} {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="dash-sidebar-footer">
          <button className="dash-nav-item" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }} onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-header">
          <button className="dash-menu-btn icon-btn" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <span className="dash-header-title">Admin Dashboard</span>
        </header>
        <div className="dash-content">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="products"   element={<DashboardProducts />} />
            <Route path="farmers"    element={<DashboardFarmers />} />
            <Route path="buyers"     element={<DashboardBuyers />} />
            <Route path="orders"     element={<DashboardOrders />} />
            <Route path="categories" element={<DashboardCategories />} />
            <Route path="news"       element={<DashboardNews />} />
            <Route path="articles"   element={<DashboardArticles />} />
            <Route path="reports"    element={<DashboardReports />} />
            <Route path="settings"   element={<DashboardSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
