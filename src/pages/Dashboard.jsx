import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard() {
  const { donations, beneficiaries, events, volunteers, totalDonations } = useApp();

  const activeBeneficiaries = beneficiaries.filter(b => b.status === 'Active').length;
  const upcomingEvents = events.filter(e => e.status === 'Upcoming').length;
  const activeVolunteers = volunteers.filter(v => v.status === 'Active').length;

  // Donations by purpose
  const purposeMap = {};
  donations.forEach(d => {
    purposeMap[d.purpose] = (purposeMap[d.purpose] || 0) + Number(d.amount);
  });
  const purposeData = Object.entries(purposeMap).map(([name, value]) => ({ name, value }));

  // Monthly donations (mock from dates)
  const monthMap = {};
  donations.forEach(d => {
    const month = d.date?.slice(0, 7) || 'Unknown';
    monthMap[month] = (monthMap[month] || 0) + Number(d.amount);
  });
  const monthData = Object.entries(monthMap).sort().map(([month, amount]) => ({
    month: month.slice(5),
    amount,
  }));

  const COLORS = ['#e8b86d', '#2dd4bf', '#3fb950', '#a78bfa', '#f85149'];

  const recentDonations = [...donations].sort((a, b) => b.id - a.id).slice(0, 5);
  const upcomingEventsList = events.filter(e => e.status === 'Upcoming').slice(0, 3);

  return (
    <div className="page-content">
      {/* Stats */}
      <div className="stat-grid">
        <div className="stat-card gold">
          <div className="stat-label">Total Donations</div>
          <div className="stat-value gold">PKR {(totalDonations / 1000).toFixed(0)}K</div>
          <div className="stat-change">↑ {donations.length} records total</div>
        </div>
        <div className="stat-card teal">
          <div className="stat-label">Active Beneficiaries</div>
          <div className="stat-value teal">{activeBeneficiaries}</div>
          <div className="stat-change">{beneficiaries.length} total registered</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Upcoming Events</div>
          <div className="stat-value green">{upcomingEvents}</div>
          <div className="stat-change">{events.length} total events</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-label">Active Volunteers</div>
          <div className="stat-value purple">{activeVolunteers}</div>
          <div className="stat-change">{volunteers.length} total volunteers</div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 32 }}>
        <div className="card" style={{ padding: 24 }}>
          <div className="section-title" style={{ marginBottom: 20 }}>Donation Trends</div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text2)', fontSize: 12 }} axisLine={false} />
                <YAxis tick={{ fill: 'var(--text2)', fontSize: 11 }} axisLine={false} tickFormatter={v => `${v/1000}K`} />
                <Tooltip
                  contentStyle={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }}
                  formatter={v => [`PKR ${v.toLocaleString()}`, 'Amount']}
                />
                <Bar dataKey="amount" fill="#e8b86d" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ padding: 24 }}>
          <div className="section-title" style={{ marginBottom: 20 }}>By Purpose</div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={purposeData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {purposeData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }}
                  formatter={v => [`PKR ${v.toLocaleString()}`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {purposeData.map((p, i) => (
              <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                <span style={{ color: 'var(--text2)', flex: 1 }}>{p.name}</span>
                <span style={{ color: 'var(--text)', fontWeight: 500 }}>PKR {(p.value / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Donations & Upcoming Events */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 24 }}>
        <div className="card">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
            <div className="section-title">Recent Donations</div>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Amount</th>
                  <th>Purpose</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentDonations.map(d => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 500 }}>{d.donor}</td>
                    <td style={{ color: '#e8b86d' }}>PKR {Number(d.amount).toLocaleString()}</td>
                    <td style={{ color: 'var(--text2)', fontSize: 13 }}>{d.purpose}</td>
                    <td>
                      <span className={`badge ${d.status === 'Received' ? 'badge-green' : 'badge-gold'}`}>{d.status}</span>
                    </td>
                  </tr>
                ))}
                {!recentDonations.length && <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text2)', padding: 32 }}>No donations yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
            <div className="section-title">Upcoming Events</div>
          </div>
          <div style={{ padding: 16 }}>
            {upcomingEventsList.length ? upcomingEventsList.map(e => (
              <div key={e.id} style={{ padding: '14px', borderRadius: 8, background: 'var(--bg3)', marginBottom: 10 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{e.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)' }}>📅 {e.date} · 📍 {e.location}</div>
                <div style={{ marginTop: 8 }}>
                  <span className="badge badge-teal">{e.type}</span>
                </div>
              </div>
            )) : (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text2)', fontSize: 14 }}>No upcoming events</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
