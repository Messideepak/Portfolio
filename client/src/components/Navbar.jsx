import React from 'react';

export default function Navbar({ onNavClick, currentView, onLogout, isAdmin }) {
  const links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <header>
      <div className="container">
        <div className="nav-wrapper">
          <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); onNavClick('portfolio'); }}>
            PORT<span style={{ color: 'var(--primary)' }}>FOLIO</span>
          </a>
          
          <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <ul className="nav-links">
              {currentView === 'portfolio' && links.map(link => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {isAdmin ? (
                <>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => onNavClick(currentView === 'admin' ? 'portfolio' : 'admin')}
                    style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}
                  >
                    {currentView === 'admin' ? 'View Site' : 'Dashboard'}
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={onLogout}
                    style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button 
                  className="btn btn-secondary" 
                  onClick={() => onNavClick(currentView === 'login' ? 'portfolio' : 'login')}
                  style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}
                >
                  Admin Portal
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
