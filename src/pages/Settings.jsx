// pages/Settings.jsx
import React, { useState } from 'react';
import { MdSave, MdBusiness, MdPalette, MdNotifications, MdSecurity } from 'react-icons/md';
import './Products.css';
import './Settings.css';

const SECTIONS = [
  { id: 'general',   icon: <MdBusiness />,       label: 'General' },
  { id: 'appearance',icon: <MdPalette />,         label: 'Appearance' },
  { id: 'notifs',    icon: <MdNotifications />,   label: 'Notifications' },
  { id: 'security',  icon: <MdSecurity />,        label: 'Security' },
];

export default function Settings() {
  const [active, setActive] = useState('general');
  const [saved, setSaved]   = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="settings animate-fadeIn">
      {/* Sidebar tabs */}
      <div className="settings__tabs">
        {SECTIONS.map(s => (
          <button key={s.id}
            className={`settings__tab ${active === s.id ? 'settings__tab--active' : ''}`}
            onClick={() => setActive(s.id)}>
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="settings__panel">
        {active === 'general' && (
          <>
            <h3 className="settings__section-title">General Settings</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Store Name</label>
                <input className="form-input" defaultValue="NexaShop" />
              </div>
              <div className="form-group">
                <label className="form-label">Currency</label>
                <select className="form-select">
                  <option>INR — ₹</option>
                  <option>USD — $</option>
                  <option>EUR — €</option>
                </select>
              </div>
              <div className="form-group form-group--full">
                <label className="form-label">Store Description</label>
                <input className="form-input" defaultValue="Premium electronics & accessories" />
              </div>
              <div className="form-group">
                <label className="form-label">Time Zone</label>
                <select className="form-select">
                  <option>Asia/Kolkata (IST)</option>
                  <option>UTC</option>
                  <option>America/New_York</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Language</label>
                <select className="form-select">
                  <option>English (India)</option>
                  <option>Hindi</option>
                </select>
              </div>
            </div>
          </>
        )}

        {active === 'appearance' && (
          <>
            <h3 className="settings__section-title">Appearance</h3>
            <div className="settings__toggle-list">
              {['Dark mode', 'Compact sidebar', 'Sticky navbar', 'Animated charts'].map(label => (
                <div key={label} className="settings__toggle-row">
                  <span>{label}</span>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked={label === 'Sticky navbar'} />
                    <span className="toggle__track"><span className="toggle__thumb" /></span>
                  </label>
                </div>
              ))}
            </div>
          </>
        )}

        {active === 'notifs' && (
          <>
            <h3 className="settings__section-title">Notifications</h3>
            <div className="settings__toggle-list">
              {['New orders', 'Low stock alerts', 'Weekly reports', 'User sign-ups', 'Return requests'].map(label => (
                <div key={label} className="settings__toggle-row">
                  <span>{label}</span>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="toggle__track"><span className="toggle__thumb" /></span>
                  </label>
                </div>
              ))}
            </div>
          </>
        )}

        {active === 'security' && (
          <>
            <h3 className="settings__section-title">Security</h3>
            <div className="form-grid">
              <div className="form-group form-group--full">
                <label className="form-label">Current Password</label>
                <input className="form-input" type="password" placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input className="form-input" type="password" placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input className="form-input" type="password" placeholder="••••••••" />
              </div>
            </div>
          </>
        )}

        <div style={{ marginTop: 24 }}>
          <button className="btn btn-primary" onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <MdSave /> {saved ? '✓ Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
