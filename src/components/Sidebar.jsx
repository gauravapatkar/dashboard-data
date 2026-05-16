// components/Sidebar.jsx
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  MdDashboard, MdInventory2, MdBarChart, MdPeople,
  MdSettings, MdLogout, MdStorefront, MdClose,
} from 'react-icons/md';
import './Sidebar.css';

const NAV_ITEMS = [
  { to: '/',          icon: <MdDashboard  />, label: 'Dashboard'  },
  { to: '/products',  icon: <MdInventory2 />, label: 'Products'   },
  { to: '/sales',     icon: <MdBarChart   />, label: 'Sales'      },
  { to: '/users',     icon: <MdPeople     />, label: 'Users'      },
  { to: '/settings',  icon: <MdSettings   />, label: 'Settings'   },
];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
        {/* Logo */}
        <div className="sidebar__logo">
          <span className="sidebar__logo-icon"><MdStorefront /></span>
          <span className="sidebar__logo-text">NexaShop</span>
          <button className="sidebar__close" onClick={onClose}><MdClose /></button>
        </div>

        <p className="sidebar__section-label">Main Menu</p>

        {/* Nav */}
        <nav className="sidebar__nav">
          {NAV_ITEMS.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
              onClick={onClose}
            >
              <span className="sidebar__link-icon">{icon}</span>
              <span className="sidebar__link-label">{label}</span>
              {location.pathname === to && <span className="sidebar__link-dot" />}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__spacer" />

        {/* Bottom */}
        <div className="sidebar__bottom">
          <div className="sidebar__user">
            <div className="sidebar__avatar">AS</div>
            <div className="sidebar__user-info">
              <span className="sidebar__user-name">Arjun Sharma</span>
              <span className="sidebar__user-role">Administrator</span>
            </div>
          </div>
          <button className="sidebar__logout">
            <MdLogout /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
