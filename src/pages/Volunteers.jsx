import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

const EMPTY = { name: '', role: '', email: '', phone: '', department: 'Operations', status: 'Active', joined: '' };
const ROLES = ['Coordinator', 'Social Worker', 'Accountant', 'Driver', 'Teacher', 'Nurse', 'IT Support', 'Field Worker'];
const DEPARTMENTS = ['Operations', 'Welfare', 'Finance', 'Education', 'Medical', 'Admin', 'Media'];
const STATUSES = ['Active', 'Inactive', 'On Leave'];

const DEPT_BADGE = { Operations: 'badge-gold', Welfare: 'badge-teal', Finance: 'badge-green', Education: 'badge-purple', Medical: 'badge-red', Admin: 'badge-gray', Media: 'badge-gray' };

export default function Volunteers() {
  const { volunteers, addVolunteer, updateVolunteer, deleteVolunteer } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = volunteers.filter(v => {
    const q = search.toLowerCase();
    const matchQ = !q || v.name.toLowerCase().includes(q) || v.role.toLowerCase().includes(q) || v.email.toLowerCase().includes(q);
    const matchD = !filterDept || v.department === filterDept;
    return matchQ && matchD;
  });

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (v) => { setForm({ ...v }); setEditId(v.id); setModal('edit'); };
  const closeModal = () => { setModal(null); setEditId(null); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.name || !form.email) return alert('Name and email are required.');
    if (modal === 'add') addVolunteer(form);
    else updateVolunteer(editId, form);
    closeModal();
  };

  return (
    <div className="page-content">
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="stat-card gold">
          <div className="stat-label">Total Volunteers</div>
          <div className="stat-value gold">{volunteers.length}</div>
          <div className="stat-change">All registered</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Active</div>
          <div className="stat-value green">{volunteers.filter(v => v.status === 'Active').length}</div>
          <div className="stat-change">Currently serving</div>
        </div>
        <div className="stat-card teal">
          <div className="stat-label">Departments</div>
          <div className="stat-value teal">{[...new Set(volunteers.map(v => v.department))].length}</div>
          <div className="stat-change">Active departments</div>
        </div>
      </div>

      <div className="card">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="search-wrapper" style={{ flex: 1, minWidth: 200 }}>
            <span className="search-icon">🔍</span>
            <input className="form-control" placeholder="Search volunteers..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 40 }} />
          </div>
          <select className="form-control" style={{ width: 160 }} value={filterDept} onChange={e => setFilterDept(e.target.value)}>
            <option value="">All Departments</option>
            {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
          </select>
          <button className="btn btn-primary" onClick={openAdd}>+ Add Volunteer</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Volunteer</th>
                <th>Role</th>
                <th>Department</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar">{v.name[0]}</div>
                      <span style={{ fontWeight: 500 }}>{v.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{v.role}</td>
                  <td><span className={`badge ${DEPT_BADGE[v.department] || 'badge-gray'}`}>{v.department}</span></td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{v.email}</td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{v.phone}</td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{v.joined}</td>
                  <td><span className={`badge ${v.status === 'Active' ? 'badge-green' : v.status === 'On Leave' ? 'badge-gold' : 'badge-gray'}`}>{v.status}</span></td>
                  <td>
                    <div className="action-row">
                      <button className="btn btn-ghost btn-sm" onClick={() => openEdit(v)}>✏️</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(v.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan={8}>
                  <div className="empty-state"><div className="empty-icon">👥</div><p>No volunteers found</p></div>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal
          title={modal === 'add' ? 'Add Volunteer' : 'Edit Volunteer'}
          onClose={closeModal}
          footer={<>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit}>{modal === 'add' ? 'Add' : 'Save'}</button>
          </>}
        >
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Volunteer name" />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-control" value={form.role} onChange={e => set('role', e.target.value)}>
                <option value="">Select role</option>
                {ROLES.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input className="form-control" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-control" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="03XX-XXXXXXX" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Department</label>
              <select className="form-control" value={form.department} onChange={e => set('department', e.target.value)}>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Join Date</label>
              <input className="form-control" type="date" value={form.joined} onChange={e => set('joined', e.target.value)} />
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
        <Modal title="Remove Volunteer?" onClose={() => setDeleteConfirm(null)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => { deleteVolunteer(deleteConfirm); setDeleteConfirm(null); }}>Remove</button>
          </>}
        >
          <p style={{ color: 'var(--text2)' }}>This will permanently remove the volunteer record.</p>
        </Modal>
      )}
    </div>
  );
}
