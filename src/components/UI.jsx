import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Input({ label, ...props }) {
  return (
    <div className="input-group">
      {label && <label>{label}</label>}
      <input className="input-field" {...props} />
    </div>
  );
}

export function Card({ children, className = '', onClick }) {
  return (
    <div className={`card ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}

export function Header({ title, showBack = false }) {
  const navigate = useNavigate();
  return (
    <header className="app-header">
      {showBack ? (
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </button>
      ) : (
        <div className="header-right"></div>
      )}
      <h1 className="header-title">{title}</h1>
      <div className="header-right"></div>
    </header>
  );
}
