// pages/Dashboard.jsx — overview with charts and summary cards
import React, { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, Sector,
} from 'recharts';
import {
  MdInventory2, MdAttachMoney, MdShoppingCart, MdTrendingUp,
  MdPeople, MdStarRate,
} from 'react-icons/md';

import StatCard  from '../components/StatCard';
import Table     from '../components/Table';
import useFetch  from '../hooks/useFetch';
import { productService, salesService, categoryService } from '../services/api';
import { formatCurrency, getStatusColor } from '../utils/helpers';
import './Dashboard.css';

// ── Custom tooltip for bar chart ──
const BarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <strong>{p.name === 'revenue' || p.name === 'profit' ? formatCurrency(p.value) : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

// ── Custom active pie sector ──
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  return (
    <g>
      <text x={cx} y={cy - 10} textAnchor="middle" fill="#1e293b" fontSize={15} fontWeight={700}>
        {payload.name}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="#64748b" fontSize={12}>
        {formatCurrency(value)}
      </text>
      <text x={cx} y={cy + 30} textAnchor="middle" fill="#94a3b8" fontSize={11}>
        {(percent * 100).toFixed(1)}%
      </text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius + 8}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
      <Sector cx={cx} cy={cy} innerRadius={outerRadius + 12} outerRadius={outerRadius + 16}
        startAngle={startAngle} endAngle={endAngle} fill={fill} />
    </g>
  );
};

// ── Top-5 product columns ──
const TOP_COLS = [
  { key: 'image', label: '',       width: 48,
    render: (v) => <span style={{ fontSize: 22 }}>{v}</span> },
  { key: 'name',  label: 'Product',
    render: (v) => <span style={{ fontWeight: 600 }}>{v}</span> },
  { key: 'category', label: 'Category' },
  { key: 'sold',  label: 'Sold', align: 'right',
    render: (v) => <strong>{v}</strong> },
  { key: 'status', label: 'Status', align: 'center',
    render: (v) => {
      const s = getStatusColor(v);
      return (
        <span style={{ background: s.bg, color: s.color, padding: '3px 10px',
          borderRadius: 99, fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}>
          {s.label}
        </span>
      );
    }},
];

export default function Dashboard() {
  const { data: products, loading: pLoad } = useFetch(() => productService.getAll());
  const { data: sales,    loading: sLoad } = useFetch(() => salesService.getAll());
  const { data: cats }                     = useFetch(() => categoryService.getAll());

  // ── Derived stats ──────────────────────────
  const totalRevenue   = useMemo(() => sales?.reduce((s, r) => s + r.revenue, 0) || 0, [sales]);
  const totalOrders    = useMemo(() => sales?.reduce((s, r) => s + r.orders, 0) || 0, [sales]);
  const totalProducts  = products?.length || 0;
  const activeProducts = products?.filter(p => p.status === 'active').length || 0;

  // top 5 by sold
  const topProducts = useMemo(() =>
    [...(products || [])].sort((a, b) => b.sold - a.sold).slice(0, 5), [products]);

  // last 6 months for bar
  const recentSales = sales?.slice(-6) || [];

  const [activePie, setActivePie] = React.useState(0);

  return (
    <div className="dashboard animate-fadeIn">

      {/* ── Stat Cards ──────────────────────── */}
      <section className="dashboard__cards">
        <StatCard icon={<MdAttachMoney />} label="Total Revenue" color="brand"
          value={formatCurrency(totalRevenue)} trend={12.4}
          sub="vs last year" />
        <StatCard icon={<MdShoppingCart />} label="Total Orders" color="green"
          value={totalOrders.toLocaleString()} trend={8.1}
          sub="All time orders" />
        <StatCard icon={<MdInventory2 />} label="Total Products" color="amber"
          value={totalProducts} trend={-2.3}
          sub={`${activeProducts} active`} />
        <StatCard icon={<MdPeople />} label="Total Users" color="purple"
          value="1,284" trend={5.7}
          sub="Registered accounts" />
        <StatCard icon={<MdTrendingUp />} label="Avg. Order Value" color="cyan"
          value={formatCurrency(totalOrders ? totalRevenue / totalOrders : 0)} trend={3.2}
          sub="Per transaction" />
        <StatCard icon={<MdStarRate />} label="Avg. Rating" color="red"
          value="4.5 ★" trend={0.3}
          sub="Product ratings" />
      </section>

      {/* ── Charts row ──────────────────────── */}
      <section className="dashboard__charts">

        {/* Bar chart */}
        <div className="chart-card">
          <div className="chart-card__header">
            <div>
              <h3 className="chart-card__title">Revenue vs Profit</h3>
              <p className="chart-card__sub">Last 6 months performance</p>
            </div>
          </div>
          {sLoad
            ? <div className="chart-skeleton" />
            : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={recentSales} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                    tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<BarTooltip />} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="revenue" name="revenue" fill="#6366f1" radius={[5,5,0,0]} />
                  <Bar dataKey="profit"  name="profit"  fill="#10b981" radius={[5,5,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
        </div>

        {/* Pie chart */}
        <div className="chart-card">
          <div className="chart-card__header">
            <div>
              <h3 className="chart-card__title">Revenue by Category</h3>
              <p className="chart-card__sub">Click a segment to explore</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                activeIndex={activePie}
                activeShape={renderActiveShape}
                data={cats || []}
                cx="50%" cy="50%"
                innerRadius={68} outerRadius={100}
                dataKey="revenue"
                nameKey="name"
                onMouseEnter={(_, idx) => setActivePie(idx)}
              >
                {(cats || []).map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="pie-legend">
            {(cats || []).map(c => (
              <span key={c.name} className="pie-legend__item">
                <span className="pie-legend__dot" style={{ background: c.color }} />
                {c.name}
              </span>
            ))}
          </div>
        </div>

      </section>

      {/* ── Top Products table ───────────────── */}
      <section className="dashboard__table-section">
        <div className="section-header">
          <div>
            <h3 className="section-header__title">Top Selling Products</h3>
            <p className="section-header__sub">Ranked by total units sold</p>
          </div>
        </div>
        <Table columns={TOP_COLS} data={topProducts} loading={pLoad} />
      </section>

    </div>
  );
}
