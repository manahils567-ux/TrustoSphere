import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

const TITLES = {
  '/dashboard': { title: 'Dashboard', sub: 'Overview of your organization' },
  '/donations': { title: 'Donations', sub: 'Manage all donation records' },
  '/beneficiaries': { title: 'Beneficiaries', sub: 'Track those receiving support' },
  '/events': { title: 'Events', sub: 'Organize and manage events' },
  '/volunteers': { title: 'Volunteers', sub: 'Coordinate your volunteer team' },
  '/search': { title: 'Search & Filter', sub: 'Find records across all modules' },
  '/settings': { title: 'Settings', sub: 'Preferences and configuration' },
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const info = TITLES[location.pathname] || { title: 'TrustSphere', sub: '' };

  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button className="btn btn-ghost menu-toggle" onClick={() => setSidebarOpen(true)} style={{ display: 'none' }}>☰</button>
            <div>
              <div className="topbar-title">{info.title}</div>
              {info.sub && <div className="topbar-sub">{info.sub}</div>}
            </div>
          </div>
          <div className="topbar-actions">
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>
              {new Date().toLocaleDateString('en-PK', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
            </div>
            <div className="avatar">TS</div>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  );
}
