import React from 'react';
import '../styles/Header.css';

const Header: React.FC = () => {
  const navItems = [
    { label: 'Courses', href: '#courses' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Method', href: '#method' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Resources', href: '#resources' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#1a1a1a" />
            <path d="M2 17L12 22L22 17" stroke="#1a1a1a" strokeWidth="2" />
            <path d="M2 12L12 17L22 12" stroke="#1a1a1a" strokeWidth="2" />
          </svg>
          <span className="logo-text">ABA English</span>
        </div>

        <nav className="nav-menu">
          {navItems.map((item, index) => (
            <a key={index} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="language-selector">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path
                d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <span>EN</span>
          </button>
          <button className="btn-secondary">Log In</button>
          <button className="btn-primary">Sign Up</button>
        </div>
      </div>
    </header>
  );
};

export default Header;