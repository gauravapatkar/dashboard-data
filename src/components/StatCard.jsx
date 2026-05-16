// components/StatCard.jsx
import React from 'react';
import './StatCard.css';

export default function StatCard({ icon, label, value, sub, trend, color = 'brand' }) {
  const isUp = trend >= 0;

  return (
    <div className={`stat-card animate-fadeIn stat-card--${color}`}>
      <div className="stat-card__header">
        <div className={`stat-card__icon stat-card__icon--${color}`}>{icon}</div>
        {trend !== undefined && (
          <span className={`stat-card__trend ${isUp ? 'stat-card__trend--up' : 'stat-card__trend--down'}`}>
            {isUp ? '▲' : '▼'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__label">{label}</div>
      {sub && <div className="stat-card__sub">{sub}</div>}
      <div className={`stat-card__bar stat-card__bar--${color}`} />
    </div>
  );
}
