import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

const EMPTY = { name: '', category: 'Orphan', support: '', contact: '', location: '', status: 'Active' };
const CATEGORIES = ['Orphan', 'Widow', 'Student', 'Disabled', 'Elderly', 'Family'];
const SUPPORTS = ['Monthly Stipend', 'Education Scholarship', 'Medical Aid', 'Food Assistance', 'Clothing', 'Housing Support'];
const STATUSES = ['Active', 'Inactive', 'Pending'];

const CATEGORY_BADGE = { Orphan: 'badge-purple', Widow: 'badge-teal', Student: 'badge-gold', Disabled: 'badge-red', Elderly: 'badge-green', Family: 'badge-gray' };

export default function Beneficiaries() {
  const { beneficiaries, addBeneficiary, updateBeneficiary, deleteBeneficiary } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = beneficiaries.filter(b => {
    const q = search.toLowerCase();
    const matchQ = !q || b.name.toLowerCase().includes(q) || b.location.toLowerCase().includes(q);
    const matchCat = !filterCat || b.category === filterCat;
    return matchQ && matchCat;
  });

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (b) => { setForm({ ...b }); setEditId(b.id); setModal('edit'); };
  const closeModal = () => { setModal(null); setEditId(null); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.name) return alert('Name is required.');
    if (modal === 'add') addBeneficiary(form);
    else updateBeneficiary(editId, form);
    closeModal();
  };

  const active = beneficiaries.filter(b => b.status === 'Active').length;

  return (
    <div className="page-content">
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="stat-card teal">
          <div className="stat-label">Total Beneficiaries</div>
          <div className="stat-value teal">{beneficiaries.length}</div>
          <div className="stat-change">All registered</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Active</div>
          <div className="stat-value green">{active}</div>
          <div className="stat-change">Currently receiving support</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-label">Categories</div>
          <div className="stat-value purple">{[...new Set(beneficiaries.map(b => b.category))].length}</div>
          <div className="stat-change">Support types</div>
        </div>
      </div>

      <div className="card">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="search-wrapper" style={{ flex: 1, minWidth: 200 }}>
            <span className="search-icon">🔍</span>
            <input className="form-control" placeholder="Search by name or location..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 40 }} />
          </div>
          <select className="form-control" style={{ width: 160 }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <button className="btn btn-primary" onClick={openAdd}>+ Add Beneficiary</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Category</th>
                <th>Support Type</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => (
                <tr key={b.id}>
                  <td style={{ color: 'var(--text2)', fontSize: 12 }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>{b.name[0]}</div>
                      <span style={{ fontWeight: 500 }}>{b.name}</span>
                    </div>
                  </td>
                  <td><span className={`badge ${CATEGORY_BADGE[b.category] || 'badge-gray'}`}>{b.category}</span></td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{b.support}</td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>📍 {b.location}</td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{b.contact}</td>
                  <td><span className={`badge ${b.status === 'Active' ? 'badge-green' : b.status === 'Pending' ? 'badge-gold' : 'badge-gray'}`}>{b.status}</span></td>
                  <td>
                    <div className="action-row">
                      <button className="btn btn-ghost btn-sm" onClick={() => openEdit(b)}>✏️ Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(b.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan={8}>
                  <div className="empty-state">
                    <div className="empty-icon">🤝</div>
                    <p>No beneficiaries found</p>
                  </div>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal
          title={modal === 'add' ? 'Add Beneficiary' : 'Edit Beneficiary'}
          onClose={closeModal}
          footer={<>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit}>{modal === 'add' ? 'Add' : 'Save'}</button>
          </>}
        >
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Beneficiary name" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Support Type</label>
            <select className="form-control" value={form.support} onChange={e => set('support', e.target.value)}>
              <option value="">Select support</option>
              {SUPPORTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-control" value={form.location} onChange={e => set('location', e.target.value)} placeholder="City / Area" />
            </div>
            <div className="form-group">
              <label className="form-label">Contact</label>
              <input className="form-control" value={form.contact} onChange={e => set('contact', e.target.value)} placeholder="03XX-XXXXXXX" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" value={form.status} onChange={e => set('status', e.target.value)}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </Modal>
      )}

      {deleteConfirm && (
        <Modal title="Confirm Delete" onClose={() => setDeleteConfirm(null)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => { deleteBeneficiary(deleteConfirm); setDeleteConfirm(null); }}>Delete</button>
          </>}
        >
          <p style={{ color: 'var(--text2)' }}>Are you sure you want to remove this beneficiary record?</p>
        </Modal>
      )}
    </div>
  );
}
