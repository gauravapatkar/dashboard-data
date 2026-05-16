// components/Table.jsx — reusable data table
import React from 'react';
import './Table.css';

export default function Table({ columns, data, loading, error, emptyMsg = 'No data found.' }) {
  if (loading) return <div className="table-skeleton">{[...Array(5)].map((_, i) => (
    <div key={i} className="table-skeleton__row" style={{ animationDelay: `${i * 0.07}s` }} />
  ))}</div>;

  if (error) return (
    <div className="table-error">
      <span className="table-error__icon">⚠️</span>
      <p>{error}</p>
    </div>
  );

  if (!data?.length) return <div className="table-empty">{emptyMsg}</div>;

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} style={{ width: col.width }} className={col.align ? `table__th--${col.align}` : ''}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, ri) => (
            <tr key={row.id ?? ri} className="animate-fadeIn" style={{ animationDelay: `${ri * 0.04}s` }}>
              {columns.map(col => (
                <td key={col.key} className={col.align ? `table__td--${col.align}` : ''}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
