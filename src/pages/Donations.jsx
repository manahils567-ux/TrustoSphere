import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

const EMPTY = { donor: '', amount: '', purpose: '', date: '', status: 'Received', method: 'Bank Transfer' };
const PURPOSES = ['Education Fund', 'Medical Aid', 'Orphan Welfare', 'Food Drive', 'General Fund', 'Emergency Relief'];
const METHODS = ['Bank Transfer', 'Cash', 'Cheque', 'Online', 'Other'];
const STATUSES = ['Received', 'Pending', 'Cancelled'];

export default function Donations() {
  const { donations, addDonation, updateDonation, deleteDonation, totalDonations } = useApp();
  const [modal, setModal] = useState(null); // null | 'add' | 'edit'
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = donations.filter(d => {
    const q = search.toLowerCase();
    const matchQ = !q || d.donor.toLowerCase().includes(q) || d.purpose.toLowerCase().includes(q);
    const matchStatus = !filterStatus || d.status === filterStatus;
    return matchQ && matchStatus;
  });

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (d) => { setForm({ ...d }); setEditId(d.id); setModal('edit'); };
  const closeModal = () => { setModal(null); setEditId(null); };

  const handleSubmit = () => {
    if (!form.donor || !form.amount || !form.date) return alert('Please fill required fields.');
    if (modal === 'add') addDonation(form);
    else updateDonation(editId, form);
    closeModal();
  };

  const handleDelete = (id) => {
    deleteDonation(id);
    setDeleteConfirm(null);
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="page-content">
      {/* Summary */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="stat-card gold">
          <div className="stat-label">Total Collected</div>
          <div className="stat-value gold">PKR {(totalDonations / 1000).toFixed(0)}K</div>
          <div className="stat-change">{donations.length} donations</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Received</div>
          <div className="stat-value green">{donations.filter(d => d.status === 'Received').length}</div>
          <div className="stat-change">Confirmed donations</div>
        </div>
        <div className="stat-card teal">
          <div className="stat-label">Pending</div>
          <div className="stat-value teal">{donations.filter(d => d.status === 'Pending').length}</div>
          <div className="stat-change">Awaiting confirmation</div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="search-wrapper" style={{ flex: 1, minWidth: 200 }}>
            <span className="search-icon">🔍</span>
            <input className="form-control" placeholder="Search donor or purpose..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 40 }} />
          </div>
          <select className="form-control" style={{ width: 160 }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-primary" onClick={openAdd}>+ Add Donation</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Donor Name</th>
                <th>Amount</th>
                <th>Purpose</th>
                <th>Date</th>
                <th>Method</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => (
                <tr key={d.id}>
                  <td style={{ color: 'var(--text2)', fontSize: 12 }}>{i + 1}</td>
                  <td style={{ fontWeight: 500 }}>{d.donor}</td>
                  <td style={{ color: '#e8b86d', fontWeight: 600 }}>PKR {Number(d.amount).toLocaleString()}</td>
                  <td><span className="badge badge-gray">{d.purpose}</span></td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{d.date}</td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{d.method}</td>
                  <td>
                    <span className={`badge ${d.status === 'Received' ? 'badge-green' : d.status === 'Pending' ? 'badge-gold' : 'badge-red'}`}>{d.status}</span>
                  </td>
                  <td>
                    <div className="action-row">
                      <button className="btn btn-ghost btn-sm" onClick={() => openEdit(d)}>✏️ Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(d.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan={8}>
                  <div className="empty-state">
                    <div className="empty-icon">💰</div>
                    <p>No donations found</p>
                  </div>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <Modal
          title={modal === 'add' ? 'Add New Donation' : 'Edit Donation'}
          onClose={closeModal}
          footer={<>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit}>{modal === 'add' ? 'Add Donation' : 'Save Changes'}</button>
          </>}
        >
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Donor Name *</label>
              <input className="form-control" value={form.donor} onChange={e => set('donor', e.target.value)} placeholder="Full name" />
            </div>
            <div className="form-group">
              <label className="form-label">Amount (PKR) *</label>
              <input className="form-control" type="number" value={form.amount} onChange={e => set('amount', e.target.value)} placeholder="0" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Purpose</label>
              <select className="form-control" value={form.purpose} onChange={e => set('purpose', e.target.value)}>
                <option value="">Select purpose</option>
                {PURPOSES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="form-control" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select className="form-control" value={form.method} onChange={e => set('method', e.target.value)}>
                {METHODS.map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" value={form.status} onChange={e => set('status', e.target.value)}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <Modal title="Confirm Delete" onClose={() => setDeleteConfirm(null)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
          </>}
        >
          <p style={{ color: 'var(--text2)' }}>Are you sure you want to delete this donation record? This action cannot be undone.</p>
        </Modal>
      )}
    </div>
  );
}
