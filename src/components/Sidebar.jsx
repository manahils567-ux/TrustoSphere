import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/dashboard', icon: '⊞', label: 'Dashboard' },
  { to: '/donations', icon: '💰', label: 'Donations' },
  { to: '/beneficiaries', icon: '🤝', label: 'Beneficiaries' },
  { to: '/events', icon: '📅', label: 'Events' },
  { to: '/volunteers', icon: '👥', label: 'Volunteers' },
  { to: '/search', icon: '🔍', label: 'Search & Filter' },
  { to: '/settings', icon: '⚙️', label: 'Settings' },
];

export default function Sidebar({ open, onClose }) {
  const { orgName } = useApp();

  return (
    <>
      {open && <div className="overlay show" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 99 }} />}
      <aside className={`sidebar${open ? ' open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-mark">
            <div className="logo-icon">🌟</div>
            <div>
              <div className="logo-text">TrustSphere</div>
              <div className="logo-sub">Management</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-label">Navigation</div>
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={onClose}
              >
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div style={{ padding: '16px', borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--text2)', textAlign: 'center' }}>
          {orgName}
        </div>
      </aside>
    </>
  );
}
