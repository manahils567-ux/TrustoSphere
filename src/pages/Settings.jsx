import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

export default function Settings() {
  const { theme, setTheme, orgName, setOrgName, clearAllData, donations, beneficiaries, events, volunteers } = useApp();
  const [nameInput, setNameInput] = useState(orgName);
  const [saved, setSaved] = useState(false);
  const [clearConfirm, setClearConfirm] = useState(false);

  const handleSave = () => {
    setOrgName(nameInput);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    clearAllData();
    setClearConfirm(false);
  };

  const rows = [
    { label: 'Total Donations', value: donations.length, color: '#e8b86d' },
    { label: 'Beneficiaries', value: beneficiaries.length, color: '#2dd4bf' },
    { label: 'Events', value: events.length, color: '#3fb950' },
    { label: 'Volunteers', value: volunteers.length, color: '#a78bfa' },
  ];

  return (
    <div className="page-content" style={{ maxWidth: 720 }}>

      {/* Org Profile */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 20 }}>Organization Profile</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 18,
            background: 'linear-gradient(135deg, #e8b86d, #2dd4bf)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32
          }}>🌟</div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700 }}>{orgName}</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4 }}>Trust Organization · Pakistan</div>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Organization Name</label>
          <input className="form-control" value={nameInput} onChange={e => setNameInput(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
          {saved && <span style={{ color: '#3fb950', fontSize: 14 }}>✓ Saved!</span>}
        </div>
      </div>

      {/* Theme */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 20 }}>Appearance</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 500 }}>Dark Mode</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4 }}>Toggle between dark and light theme</div>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" checked={theme === 'dark'} onChange={e => setTheme(e.target.checked ? 'dark' : 'light')} />
            <span className="toggle-slider" />
          </label>
        </div>

        <div className="divider" />

        <div style={{ display: 'flex', gap: 16 }}>
          {['dark', 'light'].map(t => (
            <div
              key={t}
              onClick={() => setTheme(t)}
              style={{
                padding: 16, borderRadius: 10, cursor: 'pointer', flex: 1, textAlign: 'center',
                border: `2px solid ${theme === t ? '#e8b86d' : 'var(--border)'}`,
                background: t === 'dark' ? '#0d1117' : '#f5f0e8',
                transition: 'border-color 0.2s',
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{t === 'dark' ? '🌙' : '☀️'}</div>
              <div style={{ fontSize: 13, color: t === 'dark' ? '#e6edf3' : '#1a1208', fontWeight: 500, textTransform: 'capitalize' }}>{t} Mode</div>
              {theme === t && <div style={{ fontSize: 11, color: '#e8b86d', marginTop: 4 }}>✓ Active</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Data Overview */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 20 }}>Data Overview</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {rows.map(r => (
            <div key={r.label} style={{ background: 'var(--bg3)', borderRadius: 10, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text2)' }}>{r.label}</span>
              <span style={{ fontSize: 22, fontFamily: 'Playfair Display, serif', fontWeight: 700, color: r.color }}>{r.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Data Management */}
      <div className="card" style={{ padding: 28, border: '1px solid rgba(248,81,73,0.3)' }}>
        <h3 style={{ marginBottom: 8 }}>Data Management</h3>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20 }}>Reset all data to the original seed values. This will not permanently delete anything — sample data will be restored.</p>
        <button className="btn btn-danger" onClick={() => setClearConfirm(true)}>🔄 Reset to Default Data</button>
      </div>

      {clearConfirm && (
        <Modal title="Reset Data?" onClose={() => setClearConfirm(false)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setClearConfirm(false)}>Cancel</button>
            <button className="btn btn-danger" onClick={handleClear}>Reset Data</button>
          </>}
        >
          <p style={{ color: 'var(--text2)' }}>This will reset all records to the default sample data. Your current changes will be lost.</p>
        </Modal>
      )}
    </div>
  );
}
