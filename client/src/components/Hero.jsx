import React from 'react';

export default function Hero({ profile = {} }) {
  return (
    <section id="home" className="section" style={{ display: 'flex', alignItems: 'center', minHeight: '90vh' }}>
      <div className="container">
        <div className="grid-2">
          <div>
            <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', fontWeight: 600 }}>
              Welcome to my portfolio
            </h4>
            <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
              Hi, I'm <br />
              <span className="gradient-text">{profile.name || 'Jane Doe'}</span>
            </h1>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 500 }}>
              {profile.title || 'Full Stack Developer'}
            </h2>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '550px' }}>
              {profile.bio || 'I build dynamic web applications with premium visual aesthetics.'}
            </p>
            <div style={{ display: 'flex', gap: '1.2rem' }}>
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let's Talk
              </a>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{
              width: '350px',
              height: '350px',
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              boxShadow: '0 20px 40px var(--primary-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              animation: 'morphing 15s infinite alternate ease-in-out'
            }}>
              <span style={{ fontSize: '6rem', color: 'var(--text-main)', fontWeight: 800 }}>
                {(profile.name || 'J').charAt(0)}
              </span>
            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes morphing {
                0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
                25% { border-radius: 58% 42% 75% 25% / 56% 45% 55% 44%; }
                50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
                75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
                100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
              }
            `}} />
          </div>
        </div>
      </div>
    </section>
  );
}
