import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { api } from './api';

export default function App() {
  const [view, setView] = useState('portfolio'); // 'portfolio' | 'login' | 'admin'
  const [isAdmin, setIsAdmin] = useState(api.isAuthenticated());
  const [portfolioData, setPortfolioData] = useState({
    profile: {},
    skills: [],
    experience: [],
    education: [],
    projects: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch initial portfolio data
  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await api.getPortfolioData();
      setPortfolioData(data);
    } catch (err) {
      console.error(err);
      setError('Could not fetch portfolio database. Please ensure backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setView('admin');
  };

  const handleLogout = () => {
    api.logout();
    setIsAdmin(false);
    setView('portfolio');
  };

  const handleNavClick = (targetView) => {
    if (targetView === 'admin' && !api.isAuthenticated()) {
      setView('login');
    } else {
      setView(targetView);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: '1rem' }}>
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          border: '4px solid var(--border-color)',
          borderTopColor: 'var(--primary)',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-heading)' }}>Loading Portfolio...</p>
        
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}} />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', padding: '2rem', textAlign: 'center' }}>
        <h2 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '1rem' }}>System Connection Error</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', marginBottom: '2rem' }}>{error}</p>
        <button className="btn btn-primary" onClick={fetchData}>Retry Connection</button>
      </div>
    );
  }

  return (
    <>
      {/* Dynamic Background Glow Blobs */}
      <div className="bg-glow-container">
        <div className="glow-blob glow-blob-1"></div>
        <div className="glow-blob glow-blob-2"></div>
        <div className="glow-blob glow-blob-3"></div>
      </div>

      {/* Navigation Header */}
      <Navbar 
        onNavClick={handleNavClick} 
        currentView={view} 
        onLogout={handleLogout} 
        isAdmin={isAdmin} 
      />

      {/* Render Main Content */}
      <main>
        {view === 'portfolio' && (
          <>
            <Hero profile={portfolioData.profile} />
            <About profile={portfolioData.profile} education={portfolioData.education} />
            <Skills skills={portfolioData.skills} />
            <Experience experience={portfolioData.experience} />
            <Projects projects={portfolioData.projects} />
            <Contact profile={portfolioData.profile} />
          </>
        )}

        {view === 'login' && (
          <AdminLogin onLoginSuccess={handleLoginSuccess} />
        )}

        {view === 'admin' && isAdmin && (
          <AdminDashboard 
            data={portfolioData} 
            onDataChange={setPortfolioData} 
          />
        )}
      </main>
      
      {/* Footer Section */}
      <footer style={{ padding: '3rem 0', borderTop: '1px solid var(--border-color)', background: 'var(--bg-primary)', textAlign: 'center', zIndex: 10 }}>
        <div className="container">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} {portfolioData.profile.name || 'Jane Doe'}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
