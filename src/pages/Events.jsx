import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';

const EMPTY = { title: '', date: '', location: '', description: '', type: 'Fundraiser', status: 'Upcoming' };
const TYPES = ['Fundraiser', 'Ceremony', 'Camp', 'Drive', 'Meeting', 'Workshop'];
const STATUSES = ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'];

const STATUS_BADGE = { Upcoming: 'badge-teal', Ongoing: 'badge-gold', Completed: 'badge-green', Cancelled: 'badge-red' };
const TYPE_BADGE = { Fundraiser: 'badge-gold', Ceremony: 'badge-purple', Camp: 'badge-teal', Drive: 'badge-green' };

export default function Events() {
  const { events, addEvent, updateEvent, deleteEvent } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [view, setView] = useState('list'); // list | grid

  const filtered = events.filter(e => {
    const q = search.toLowerCase();
    const matchQ = !q || e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q);
    const matchS = !filterStatus || e.status === filterStatus;
    return matchQ && matchS;
  });

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (e) => { setForm({ ...e }); setEditId(e.id); setModal('edit'); };
  const closeModal = () => { setModal(null); setEditId(null); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.title || !form.date) return alert('Title and date are required.');
    if (modal === 'add') addEvent(form);
    else updateEvent(editId, form);
    closeModal();
  };

  return (
    <div className="page-content">
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {STATUSES.map((s, i) => {
          const colors = ['teal', 'gold', 'green', 'purple'];
          return (
            <div key={s} className={`stat-card ${colors[i]}`}>
              <div className="stat-label">{s}</div>
              <div className={`stat-value ${colors[i]}`}>{events.filter(e => e.status === s).length}</div>
              <div className="stat-change">events</div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="search-wrapper" style={{ flex: 1, minWidth: 200 }}>
            <span className="search-icon">🔍</span>
            <input className="form-control" placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 40 }} />
          </div>
          <select className="form-control" style={{ width: 160 }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-ghost btn-sm" onClick={() => setView(v => v === 'list' ? 'grid' : 'list')}>
            {view === 'list' ? '⊞ Grid' : '☰ List'}
          </button>
          <button className="btn btn-primary" onClick={openAdd}>+ Add Event</button>
        </div>

        {view === 'list' ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Event Title</th>
                  <th>Date</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e, i) => (
                  <tr key={e.id}>
                    <td style={{ color: 'var(--text2)', fontSize: 12 }}>{i + 1}</td>
                    <td style={{ fontWeight: 500 }}>{e.title}</td>
                    <td style={{ color: 'var(--text2)' }}>📅 {e.date}</td>
                    <td style={{ color: 'var(--text2)', fontSize: 13 }}>📍 {e.location}</td>
                    <td><span className={`badge ${TYPE_BADGE[e.type] || 'badge-gray'}`}>{e.type}</span></td>
                    <td><span className={`badge ${STATUS_BADGE[e.status]}`}>{e.status}</span></td>
                    <td>
                      <div className="action-row">
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(e)}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(e.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!filtered.length && (
                  <tr><td colSpan={7}>
                    <div className="empty-state"><div className="empty-icon">📅</div><p>No events found</p></div>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {filtered.map(e => (
              <div key={e.id} style={{ background: 'var(--bg3)', borderRadius: 10, padding: 20, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span className={`badge ${TYPE_BADGE[e.type] || 'badge-gray'}`}>{e.type}</span>
                  <span className={`badge ${STATUS_BADGE[e.status]}`}>{e.status}</span>
                </div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{e.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>📅 {e.date}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>📍 {e.location}</div>
                {e.description && <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5, marginBottom: 16 }}>{e.description}</p>}
                <div className="action-row">
                  <button className="btn btn-ghost btn-sm" onClick={() => openEdit(e)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(e.id)}>🗑️ Delete</button>
                </div>
              </div>
            ))}
            {!filtered.length && (
              <div className="empty-state" style={{ gridColumn: '1/-1' }}>
                <div className="empty-icon">📅</div><p>No events found</p>
              </div>
            )}
          </div>
        )}
      </div>

      {modal && (
        <Modal
          title={modal === 'add' ? 'Create Event' : 'Edit Event'}
          onClose={closeModal}
          footer={<>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit}>{modal === 'add' ? 'Create' : 'Save'}</button>
          </>}
        >
          <div className="form-group">
            <label className="form-label">Event Title *</label>
            <input className="form-control" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Event name" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="form-control" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control" value={form.type} onChange={e => set('type', e.target.value)}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input className="form-control" value={form.location} onChange={e => set('location', e.target.value)} placeholder="Venue / City" />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-control" rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Event details..." />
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
        <Modal title="Delete Event?" onClose={() => setDeleteConfirm(null)}
          footer={<>
            <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => { deleteEvent(deleteConfirm); setDeleteConfirm(null); }}>Delete</button>
          </>}
        >
          <p style={{ color: 'var(--text2)' }}>This will permanently delete the event. Continue?</p>
        </Modal>
      )}
    </div>
  );
}
