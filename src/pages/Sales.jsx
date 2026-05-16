// pages/Sales.jsx — detailed sales analytics
import React, { useMemo } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { MdTrendingUp, MdShoppingCart, MdAssignmentReturn, MdAttachMoney } from 'react-icons/md';

import StatCard  from '../components/StatCard';
import Table     from '../components/Table';
import useFetch  from '../hooks/useFetch';
import { salesService } from '../services/api';
import { formatCurrency, formatNumber } from '../utils/helpers';
import './Dashboard.css';
import './Products.css';

const COLS = [
  { key: 'month',   label: 'Month' },
  { key: 'orders',  label: 'Orders',  align: 'right', render: v => formatNumber(v) },
  { key: 'revenue', label: 'Revenue', align: 'right', render: v => <strong>{formatCurrency(v)}</strong> },
  { key: 'profit',  label: 'Profit',  align: 'right', render: v => <span style={{ color: 'var(--success)', fontWeight: 600 }}>{formatCurrency(v)}</span> },
  { key: 'returns', label: 'Returns', align: 'right',
    render: v => <span style={{ color: 'var(--danger)' }}>{v}</span> },
  { key: 'margin',  label: 'Margin',  align: 'right',
    render: (_, row) => {
      const m = ((row.profit / row.revenue) * 100).toFixed(1);
      return <span style={{ fontWeight: 700, color: m > 30 ? 'var(--success)' : 'var(--warning)' }}>{m}%</span>;
    }},
];

export default function Sales() {
  const { data: sales, loading, error } = useFetch(() => salesService.getAll());

  const totals = useMemo(() => {
    if (!sales) return {};
    return {
      revenue: sales.reduce((s, r) => s + r.revenue, 0),
      orders:  sales.reduce((s, r) => s + r.orders, 0),
      profit:  sales.reduce((s, r) => s + r.profit, 0),
      returns: sales.reduce((s, r) => s + r.returns, 0),
    };
  }, [sales]);

  return (
    <div className="dashboard animate-fadeIn">

      {/* ── Stats ──────────────────────────── */}
      <section className="dashboard__cards">
        <StatCard icon={<MdAttachMoney />}      label="Total Revenue" color="brand"  value={formatCurrency(totals.revenue || 0)} trend={14.2} />
        <StatCard icon={<MdShoppingCart />}     label="Total Orders"  color="green"  value={formatNumber(totals.orders || 0)} trend={9.3} />
        <StatCard icon={<MdTrendingUp />}       label="Total Profit"  color="purple" value={formatCurrency(totals.profit || 0)} trend={11.8} />
        <StatCard icon={<MdAssignmentReturn />} label="Total Returns" color="red"    value={formatNumber(totals.returns || 0)} trend={-2.1} />
      </section>

      {/* ── Area chart ─────────────────────── */}
      <div className="chart-card">
        <div className="chart-card__header">
          <div>
            <h3 className="chart-card__title">Annual Revenue Trend</h3>
            <p className="chart-card__sub">Monthly revenue across the full year</p>
          </div>
        </div>
        {!loading && (
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={sales || []} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v, name) => [formatCurrency(v), name]} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue" />
              <Area type="monotone" dataKey="profit"  stroke="#10b981" strokeWidth={2.5} fill="url(#profGrad)" name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ── Orders bar ─────────────────────── */}
      <div className="chart-card">
        <div className="chart-card__header">
          <div>
            <h3 className="chart-card__title">Orders vs Returns</h3>
            <p className="chart-card__sub">Monthly comparison</p>
          </div>
        </div>
        {!loading && (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sales || []} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="orders"  name="Orders"  fill="#6366f1" radius={[5,5,0,0]} />
              <Bar dataKey="returns" name="Returns" fill="#ef4444" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ── Data table ─────────────────────── */}
      <div className="table-card">
        <div style={{ padding: '16px 20px 0' }}>
          <h3 className="section-header__title">Monthly Breakdown</h3>
          <p className="section-header__sub" style={{ marginBottom: 12 }}>All months at a glance</p>
        </div>
        <Table columns={COLS} data={sales} loading={loading} error={error} />
      </div>

    </div>
  );
}
