import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Landing() {
  const navigate = useNavigate();
  const { totalDonations, beneficiaries, events } = useApp();

  return (
    <div className="landing">
      {/* Nav */}
      <nav className="landing-nav">
        <div className="logo-mark">
          <div className="logo-icon">🌟</div>
          <div>
            <div className="logo-text">TrustSphere</div>
            <div className="logo-sub">Trust Organization Management</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>Sign In</button>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Enter Dashboard →</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="hero-bg" />

        <div className="hero-content">
          <div className="hero-tag">✦ Trusted by Organizations Across Pakistan</div>
          <h1 className="hero-title">
            Manage Donations.<br />
            <span>Empower Lives.</span>
          </h1>
          <p className="hero-subtitle">
            TrustSphere is a comprehensive management platform for trust organizations —
            track donations, manage beneficiaries, organize events, and coordinate volunteers
            from a single, powerful dashboard.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" style={{ padding: '14px 28px', fontSize: 16 }} onClick={() => navigate('/dashboard')}>
              Open Dashboard →
            </button>
            <button className="btn btn-ghost" style={{ padding: '14px 28px', fontSize: 16 }}>
              Watch Demo
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="mini-card">
            <div className="mini-stat" style={{ color: '#e8b86d' }}>PKR {(totalDonations / 1000).toFixed(0)}K</div>
            <div className="mini-label">Total Donations</div>
            <div style={{ marginTop: 12 }}>
              <div className="progress-bar"><div className="progress-fill" style={{ width: '72%' }} /></div>
            </div>
          </div>
          <div className="mini-card">
            <div className="mini-stat" style={{ color: '#2dd4bf' }}>{beneficiaries.filter(b => b.status === 'Active').length}</div>
            <div className="mini-label">Active Beneficiaries</div>
            <div style={{ marginTop: 12, fontSize: 20 }}>🤝</div>
          </div>
          <div className="mini-card">
            <div className="mini-stat" style={{ color: '#3fb950' }}>{events.filter(e => e.status === 'Upcoming').length}</div>
            <div className="mini-label">Upcoming Events</div>
            <div style={{ marginTop: 12, fontSize: 20 }}>📅</div>
          </div>
          <div className="mini-card">
            <div className="mini-stat" style={{ color: '#a78bfa' }}>100%</div>
            <div className="mini-label">Transparency</div>
            <div style={{ marginTop: 12, fontSize: 20 }}>✓</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <div className="feature-item">
          <div className="feature-icon">💰</div>
          <h3 className="feature-title">Donation Tracking</h3>
          <p className="feature-desc">Record, manage, and analyze every donation with full CRUD operations, donor history, and purpose categorization.</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">🤝</div>
          <h3 className="feature-title">Beneficiary Management</h3>
          <p className="feature-desc">Maintain detailed records of beneficiaries, track support history, and manage eligibility across categories.</p>
        </div>
        <div className="feature-item">
          <div className="feature-icon">📅</div>
          <h3 className="feature-title">Event Organization</h3>
          <p className="feature-desc">Plan and track organizational events, campaigns, and drives with complete scheduling and status management.</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '24px 60px', borderTop: '1px solid var(--border)', textAlign: 'center', fontSize: 13, color: 'var(--text2)' }}>
        TrustSphere — Trust Organization Management System · Built with React JS
      </footer>
    </div>
  );
}
