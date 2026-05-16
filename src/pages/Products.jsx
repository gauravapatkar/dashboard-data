// pages/Products.jsx — full CRUD with modal
import React, { useState, useMemo } from 'react';
import { MdAdd, MdEdit, MdDelete, MdSearch, MdRefresh } from 'react-icons/md';

import Table   from '../components/Table';
import Modal   from '../components/Modal';
import useFetch from '../hooks/useFetch';
import { productService } from '../services/api';
import { formatCurrency, getStatusColor, truncate } from '../utils/helpers';
import './Products.css';

const EMPTY_FORM = {
  name: '', category: '', price: '', stock: '',
  status: 'active', rating: '', sold: '', image: '📦',
};

const CATEGORIES = ['Electronics', 'Furniture', 'Accessories', 'Wearables'];
const STATUSES   = [
  { value: 'active',       label: 'Active' },
  { value: 'low_stock',    label: 'Low Stock' },
  { value: 'out_of_stock', label: 'Out of Stock' },
];

export default function Products() {
  const { data: products, loading, error, refetch } = useFetch(() => productService.getAll());

  const [search,      setSearch]      = useState('');
  const [modal,       setModal]       = useState(null); // 'add'|'edit'|'delete'
  const [selected,    setSelected]    = useState(null);
  const [form,        setForm]        = useState(EMPTY_FORM);
  const [saving,      setSaving]      = useState(false);
  const [filterCat,   setFilterCat]   = useState('all');

  // ── Filtering ──────────────────────────────────────────────
  const filtered = useMemo(() => {
    if (!products) return [];
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.category.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCat === 'all' || p.category === filterCat;
      return matchSearch && matchCat;
    });
  }, [products, search, filterCat]);

  // ── Handlers ───────────────────────────────────────────────
  const openAdd = () => { setForm(EMPTY_FORM); setModal('add'); };

  const openEdit = (row) => {
    setSelected(row);
    setForm({ ...row, price: String(row.price), stock: String(row.stock), rating: String(row.rating), sold: String(row.sold) });
    setModal('edit');
  };

  const openDelete = (row) => { setSelected(row); setModal('delete'); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        price:  parseFloat(form.price)  || 0,
        stock:  parseInt(form.stock)    || 0,
        rating: parseFloat(form.rating) || 0,
        sold:   parseInt(form.sold)     || 0,
      };
      if (modal === 'add')  await productService.create(payload);
      if (modal === 'edit') await productService.update(selected.id, payload);
      await refetch();
      closeModal();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setSaving(true);
    try {
      await productService.delete(selected.id);
      await refetch();
      closeModal();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ── Table columns ──────────────────────────────────────────
  const columns = [
    { key: 'image', label: '', width: 48,
      render: (v) => <span style={{ fontSize: 24 }}>{v}</span> },
    { key: 'name',  label: 'Product',
      render: (v, row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--gray-900)' }}>{truncate(v)}</div>
          <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>ID #{row.id}</div>
        </div>
      )},
    { key: 'category', label: 'Category',
      render: (v) => (
        <span className="badge badge--blue">{v}</span>
      )},
    { key: 'price', label: 'Price', align: 'right',
      render: (v) => <strong style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatCurrency(v)}</strong> },
    { key: 'stock', label: 'Stock', align: 'right',
      render: (v, row) => (
        <span style={{ color: v === 0 ? 'var(--danger)' : v < 10 ? 'var(--warning)' : 'var(--success)', fontWeight: 600 }}>
          {v}
        </span>
      )},
    { key: 'sold',  label: 'Sold', align: 'right' },
    { key: 'rating', label: 'Rating', align: 'center',
      render: (v) => <span>⭐ {v}</span> },
    { key: 'status', label: 'Status', align: 'center',
      render: (v) => {
        const s = getStatusColor(v);
        return <span style={{ background: s.bg, color: s.color, padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>{s.label}</span>;
      }},
    { key: 'actions', label: '', align: 'right',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
          <button className="action-btn action-btn--edit" onClick={() => openEdit(row)}><MdEdit /></button>
          <button className="action-btn action-btn--del"  onClick={() => openDelete(row)}><MdDelete /></button>
        </div>
      )},
  ];

  return (
    <div className="page animate-fadeIn">

      {/* ── Header ─────────────────────────── */}
      <div className="page__header">
        <div>
          <h2 className="page__title">Product Catalog</h2>
          <p className="page__sub">{filtered.length} products found</p>
        </div>
        <div className="page__actions">
          <button className="icon-btn" onClick={refetch} title="Refresh"><MdRefresh /></button>
          <button className="btn btn-primary" onClick={openAdd}><MdAdd /> Add Product</button>
        </div>
      </div>

      {/* ── Filters ────────────────────────── */}
      <div className="filter-bar">
        <div className="search-box">
          <MdSearch className="search-box__icon" />
          <input className="search-box__input" placeholder="Search products…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="filter-select" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* ── Table ──────────────────────────── */}
      <div className="table-card">
        <Table columns={columns} data={filtered} loading={loading} error={error} />
      </div>

      {/* ── Add / Edit Modal ───────────────── */}
      {(modal === 'add' || modal === 'edit') && (
        <Modal title={modal === 'add' ? 'Add New Product' : 'Edit Product'} onClose={closeModal}>
          <div className="form-grid">
            <div className="form-group form-group--full">
              <label className="form-label">Product Name</label>
              <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Wireless Headphones" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" name="category" value={form.category} onChange={handleChange}>
                <option value="">Select…</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input className="form-input" type="number" name="price" value={form.price} onChange={handleChange} placeholder="0.00" />
            </div>
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input className="form-input" type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="0" />
            </div>
            <div className="form-group">
              <label className="form-label">Rating (0–5)</label>
              <input className="form-input" type="number" step="0.1" min="0" max="5" name="rating" value={form.rating} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Units Sold</label>
              <input className="form-input" type="number" name="sold" value={form.sold} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Emoji Icon</label>
              <input className="form-input" name="image" value={form.image} onChange={handleChange} placeholder="📦" />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : modal === 'add' ? 'Add Product' : 'Save Changes'}
            </button>
          </div>
        </Modal>
      )}

      {/* ── Delete Modal ───────────────────── */}
      {modal === 'delete' && selected && (
        <Modal title="Delete Product" onClose={closeModal} maxWidth={400}>
          <p style={{ color: 'var(--gray-600)', marginBottom: 20 }}>
            Are you sure you want to delete <strong>{selected.name}</strong>? This cannot be undone.
          </p>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-danger" onClick={handleDelete} disabled={saving}>
              {saving ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
