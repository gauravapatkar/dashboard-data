// components/Modal.jsx — generic modal dialog
import React, { useEffect } from 'react';
import { MdClose } from 'react-icons/md';
import './Modal.css';

export default function Modal({ title, onClose, children, maxWidth = 520 }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal animate-fadeIn"
        style={{ maxWidth }}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 className="modal__title">{title}</h2>
          <button className="modal__close" onClick={onClose}><MdClose /></button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
