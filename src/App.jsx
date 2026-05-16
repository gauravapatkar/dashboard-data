// App.jsx — router setup
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Layout    from './components/Layout';
import Dashboard from './pages/Dashboard';
import Products  from './pages/Products';
import Sales     from './pages/Sales';
import Users     from './pages/Users';
import Settings  from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index          element={<Dashboard />} />
          <Route path="products" element={<Products  />} />
          <Route path="sales"    element={<Sales     />} />
          <Route path="users"    element={<Users     />} />
          <Route path="settings" element={<Settings  />} />
          <Route path="*"        element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
