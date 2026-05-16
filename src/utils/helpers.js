// utils/helpers.js

export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export const formatNumber = (value) =>
  new Intl.NumberFormat('en-IN').format(value);

export const getStatusColor = (status) => {
  const map = {
    active:       { bg: '#dcfce7', color: '#166534', label: 'Active' },
    inactive:     { bg: '#fee2e2', color: '#991b1b', label: 'Inactive' },
    low_stock:    { bg: '#fef9c3', color: '#854d0e', label: 'Low Stock' },
    out_of_stock: { bg: '#fee2e2', color: '#991b1b', label: 'Out of Stock' },
  };
  return map[status] || { bg: '#f1f5f9', color: '#475569', label: status };
};

export const truncate = (str, n = 28) =>
  str.length > n ? str.slice(0, n - 1) + '…' : str;
