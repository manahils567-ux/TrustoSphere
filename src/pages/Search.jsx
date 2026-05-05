import { useState } from 'react';
import { useApp } from '../context/AppContext';

const TABS = ['All', 'Donations', 'Beneficiaries', 'Events', 'Volunteers'];

export default function Search() {
  const { donations, beneficiaries, events, volunteers } = useApp();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const q = query.toLowerCase().trim();

  const filtDonations = donations.filter(d => {
    if (tab !== 'All' && tab !== 'Donations') return false;
    if (q && !d.donor.toLowerCase().includes(q) && !d.purpose.toLowerCase().includes(q)) return false;
    if (dateFrom && d.date < dateFrom) return false;
    if (dateTo && d.date > dateTo) return false;
    return true;
  });

  const filtBeneficiaries = beneficiaries.filter(b => {
    if (tab !== 'All' && tab !== 'Beneficiaries') return false;
    if (q && !b.name.toLowerCase().includes(q) && !b.category.toLowerCase().includes(q) && !b.location.toLowerCase().includes(q)) return false;
    return true;
  });

  const filtEvents = events.filter(e => {
    if (tab !== 'All' && tab !== 'Events') return false;
    if (q && !e.title.toLowerCase().includes(q) && !e.location.toLowerCase().includes(q)) return false;
    if (dateFrom && e.date < dateFrom) return false;
    if (dateTo && e.date > dateTo) return false;
    return true;
  });

  const filtVolunteers = volunteers.filter(v => {
    if (tab !== 'All' && tab !== 'Volunteers') return false;
    if (q && !v.name.toLowerCase().includes(q) && !v.role.toLowerCase().includes(q) && !v.department.toLowerCase().includes(q)) return false;
    return true;
  });

  const totalResults = filtDonations.length + filtBeneficiaries.length + filtEvents.length + filtVolunteers.length;

  return (
    <div className="page-content">
      {/* Search Bar */}
      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <div className="search-wrapper">
            <span className="search-icon" style={{ fontSize: 18 }}>🔍</span>
            <input
              className="form-control"
              style={{ paddingLeft: 44, fontSize: 16, padding: '14px 14px 14px 44px' }}
              placeholder="Search across all records..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 4, background: 'var(--bg3)', borderRadius: 8, padding: 4 }}>
            {TABS.map(t => (
              <button
                key={t}
                className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-ghost'}`}
                style={{ border: 'none' }}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {(tab === 'All' || tab === 'Donations' || tab === 'Events') && (
            <>
              <input className="form-control" type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ width: 160 }} title="From date" />
              <span style={{ color: 'var(--text2)', fontSize: 13 }}>to</span>
              <input className="form-control" type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ width: 160 }} title="To date" />
            </>
          )}

          {(query || dateFrom || dateTo) && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setQuery(''); setDateFrom(''); setDateTo(''); }}>✕ Clear</button>
          )}
        </div>

        {query && (
          <div style={{ marginTop: 14, fontSize: 13, color: 'var(--text2)' }}>
            Found <strong style={{ color: 'var(--text)' }}>{totalResults}</strong> results for "{query}"
          </div>
        )}
      </div>

      {/* Results */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {(tab === 'All' || tab === 'Donations') && filtDonations.length > 0 && (
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>💰</span>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 18 }}>Donations</span>
              <span className="badge badge-gold" style={{ marginLeft: 'auto' }}>{filtDonations.length}</span>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Donor</th><th>Amount</th><th>Purpose</th><th>Date</th><th>Status</th></tr></thead>
                <tbody>
                  {filtDonations.map(d => (
                    <tr key={d.id}>
                      <td style={{ fontWeight: 500 }}>{d.donor}</td>
                      <td style={{ color: '#e8b86d' }}>PKR {Number(d.amount).toLocaleString()}</td>
                      <td style={{ color: 'var(--text2)' }}>{d.purpose}</td>
                      <td style={{ color: 'var(--text2)' }}>{d.date}</td>
                      <td><span className={`badge ${d.status === 'Received' ? 'badge-green' : 'badge-gold'}`}>{d.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(tab === 'All' || tab === 'Beneficiaries') && filtBeneficiaries.length > 0 && (
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>🤝</span>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 18 }}>Beneficiaries</span>
              <span className="badge badge-teal" style={{ marginLeft: 'auto' }}>{filtBeneficiaries.length}</span>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Name</th><th>Category</th><th>Support</th><th>Location</th><th>Status</th></tr></thead>
                <tbody>
                  {filtBeneficiaries.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 500 }}>{b.name}</td>
                      <td><span className="badge badge-purple">{b.category}</span></td>
                      <td style={{ color: 'var(--text2)' }}>{b.support}</td>
                      <td style={{ color: 'var(--text2)' }}>📍 {b.location}</td>
                      <td><span className={`badge ${b.status === 'Active' ? 'badge-green' : 'badge-gray'}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(tab === 'All' || tab === 'Events') && filtEvents.length > 0 && (
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>📅</span>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 18 }}>Events</span>
              <span className="badge badge-teal" style={{ marginLeft: 'auto' }}>{filtEvents.length}</span>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Title</th><th>Date</th><th>Location</th><th>Type</th><th>Status</th></tr></thead>
                <tbody>
                  {filtEvents.map(e => (
                    <tr key={e.id}>
                      <td style={{ fontWeight: 500 }}>{e.title}</td>
                      <td style={{ color: 'var(--text2)' }}>{e.date}</td>
                      <td style={{ color: 'var(--text2)' }}>📍 {e.location}</td>
                      <td><span className="badge badge-gold">{e.type}</span></td>
                      <td><span className={`badge ${e.status === 'Upcoming' ? 'badge-teal' : e.status === 'Completed' ? 'badge-green' : 'badge-gray'}`}>{e.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(tab === 'All' || tab === 'Volunteers') && filtVolunteers.length > 0 && (
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>👥</span>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 18 }}>Volunteers</span>
              <span className="badge badge-purple" style={{ marginLeft: 'auto' }}>{filtVolunteers.length}</span>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Email</th><th>Status</th></tr></thead>
                <tbody>
                  {filtVolunteers.map(v => (
                    <tr key={v.id}>
                      <td style={{ fontWeight: 500 }}>{v.name}</td>
                      <td style={{ color: 'var(--text2)' }}>{v.role}</td>
                      <td><span className="badge badge-gold">{v.department}</span></td>
                      <td style={{ color: 'var(--text2)' }}>{v.email}</td>
                      <td><span className={`badge ${v.status === 'Active' ? 'badge-green' : 'badge-gray'}`}>{v.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!query && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <p style={{ fontSize: 16, marginBottom: 8 }}>Start searching</p>
            <p style={{ fontSize: 13 }}>Type a name, purpose, location or any keyword above</p>
          </div>
        )}

        {query && totalResults === 0 && (
          <div className="empty-state">
            <div className="empty-icon">😔</div>
            <p>No results found for "{query}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
