// pages/Users.jsx
import React, { useState, useMemo } from 'react';
import { MdAdd, MdEdit, MdDelete, MdSearch } from 'react-icons/md';
import Table    from '../components/Table';
import Modal    from '../components/Modal';
import useFetch from '../hooks/useFetch';
import { userService } from '../services/api';
import './Products.css';

const ROLES   = ['Admin', 'Manager', 'User'];
const EMPTY   = { name: '', email: '', role: 'User', status: 'active', joined: new Date().toISOString().slice(0,10), orders: 0 };

export default function Users() {
  const { data: users, loading, error, refetch } = useFetch(() => userService.getAll());
  const [search,   setSearch]   = useState('');
  const [modal,    setModal]    = useState(null);
  const [selected, setSelected] = useState(null);
  const [form,     setForm]     = useState(EMPTY);
  const [saving,   setSaving]   = useState(false);

  const filtered = useMemo(() =>
    (users || []).filter(u => u.name.toLowerCase().includes(search.toLowerCase()) ||
                              u.email.toLowerCase().includes(search.toLowerCase())),
    [users, search]);

  const openAdd    = () => { setForm(EMPTY); setModal('add'); };
  const openEdit   = (r) => { setSelected(r); setForm({...r}); setModal('edit'); };
  const openDelete = (r) => { setSelected(r); setModal('delete'); };
  const closeModal = () => { setModal(null); setSelected(null); };
  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      if (modal === 'add')  await userService.create(form);
      if (modal === 'edit') await userService.update(selected.id, form);
      await refetch(); closeModal();
    } catch (err) { alert(err.message); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setSaving(true);
    try { await userService.delete(selected.id); await refetch(); closeModal(); }
    catch (err) { alert(err.message); } finally { setSaving(false); }
  };

  const ROLE_COLORS = { Admin: { bg: '#fce7f3', color: '#9d174d' }, Manager: { bg: '#ede9fe', color: '#5b21b6' }, User: { bg: '#e0f2fe', color: '#075985' } };

  const columns = [
    { key: 'name', label: 'Name',
      render: (v, r) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--brand-100)',
            color: 'var(--brand-700)', fontWeight: 700, fontSize: 13,
            display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            {v.split(' ').map(n => n[0]).join('').slice(0,2)}
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>{v}</div>
            <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{r.email}</div>
          </div>
        </div>
      )},
    { key: 'role', label: 'Role', align: 'center',
      render: v => {
        const c = ROLE_COLORS[v] || ROLE_COLORS.User;
        return <span style={{ ...c, padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>{v}</span>;
      }},
    { key: 'status', label: 'Status', align: 'center',
      render: v => (
        <span style={{ background: v === 'active' ? '#dcfce7' : '#fee2e2',
          color: v === 'active' ? '#166534' : '#991b1b',
          padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>
          {v === 'active' ? 'Active' : 'Inactive'}
        </span>
      )},
    { key: 'joined',  label: 'Joined',  render: v => new Date(v).toLocaleDateString('en-IN') },
    { key: 'orders',  label: 'Orders',  align: 'right', render: v => <strong>{v}</strong> },
    { key: 'actions', label: '', align: 'right',
      render: (_, r) => (
        <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
          <button className="action-btn action-btn--edit" onClick={() => openEdit(r)}><MdEdit /></button>
          <button className="action-btn action-btn--del"  onClick={() => openDelete(r)}><MdDelete /></button>
        </div>
      )},
  ];

  return (
    <div className="page animate-fadeIn">
      <div className="page__header">
        <div>
          <h2 className="page__title">Users</h2>
          <p className="page__sub">{filtered.length} team members</p>
        </div>
        <div className="page__actions">
          <button className="btn btn-primary" onClick={openAdd}><MdAdd /> Add User</button>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <MdSearch className="search-box__icon" />
          <input className="search-box__input" placeholder="Search users…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-card">
        <Table columns={columns} data={filtered} loading={loading} error={error} />
      </div>

      {(modal === 'add' || modal === 'edit') && (
        <Modal title={modal === 'add' ? 'Add User' : 'Edit User'} onClose={closeModal}>
          <div className="form-grid">
            <div className="form-group form-group--full">
              <label className="form-label">Full Name</label>
              <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Arjun Sharma" />
            </div>
            <div className="form-group form-group--full">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="arjun@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-select" name="role" value={form.role} onChange={handleChange}>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Joined Date</label>
              <input className="form-input" type="date" name="joined" value={form.joined} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Orders</label>
              <input className="form-input" type="number" name="orders" value={form.orders} onChange={handleChange} />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : modal === 'add' ? 'Add User' : 'Save'}
            </button>
          </div>
        </Modal>
      )}

      {modal === 'delete' && selected && (
        <Modal title="Remove User" onClose={closeModal} maxWidth={400}>
          <p style={{ color: 'var(--gray-600)', marginBottom: 20 }}>
            Remove <strong>{selected.name}</strong> from the system? This cannot be undone.
          </p>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-danger" onClick={handleDelete} disabled={saving}>
              {saving ? 'Removing…' : 'Remove'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
