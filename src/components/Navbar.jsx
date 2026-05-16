// components/Navbar.jsx
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  MdMenu, MdNotifications, MdSearch, MdRefresh,
} from 'react-icons/md';
import './Navbar.css';

const PAGE_TITLES = {
  '/':         { title: 'Dashboard',  subtitle: 'Welcome back, Arjun 👋' },
  '/products': { title: 'Products',   subtitle: 'Manage your product catalog' },
  '/sales':    { title: 'Sales',      subtitle: 'Revenue & order analytics' },
  '/users':    { title: 'Users',      subtitle: 'Manage team members' },
  '/settings': { title: 'Settings',  subtitle: 'App configuration' },
};

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const page = PAGE_TITLES[pathname] || { title: 'Dashboard', subtitle: '' };
  const [search, setSearch] = useState('');

  return (
    <header className="navbar">
      {/* Left */}
      <div className="navbar__left">
        <button className="navbar__menu-btn" onClick={onMenuClick} aria-label="Toggle sidebar">
          <MdMenu />
        </button>
        <div className="navbar__page-info">
          <h1 className="navbar__title">{page.title}</h1>
          <p className="navbar__subtitle">{page.subtitle}</p>
        </div>
      </div>

      {/* Search */}
      <div className="navbar__search">
        <MdSearch className="navbar__search-icon" />
        <input
          className="navbar__search-input"
          placeholder="Search anything…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Right */}
      <div className="navbar__right">
        <button className="navbar__icon-btn" title="Refresh">
          <MdRefresh />
        </button>
        <button className="navbar__icon-btn navbar__notif-btn" title="Notifications">
          <MdNotifications />
          <span className="navbar__badge">3</span>
        </button>
        <div className="navbar__avatar-wrap">
          <div className="navbar__avatar">AS</div>
          <div className="navbar__status-dot" />
        </div>
      </div>
    </header>
  );
}
