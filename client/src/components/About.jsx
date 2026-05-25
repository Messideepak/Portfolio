import React from 'react';
import { API_BASE_URL } from '../api';

export default function About({ profile = {}, education = [] }) {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="grid-2">
          <div className="glass-card" style={{ height: '100%' }}>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>My Journey</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: 1.7 }}>
              {profile.about || 'Provide details about your background.'}
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginTop: '2rem' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Location</span>
                <span style={{ fontWeight: 500, fontSize: '1rem' }}>{profile.location || 'San Francisco, CA'}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email</span>
                <span style={{ fontWeight: 500, fontSize: '1rem' }}>{profile.email || 'your.email@example.com'}</span>
              </div>
            </div>
            
            {profile.resumeUrl && (() => {
              const href = profile.resumeUrl.startsWith('http') ? profile.resumeUrl : `${API_BASE_URL}${profile.resumeUrl}`;
              return (
                <a href={href} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ marginTop: '2.5rem' }}>
                  Download Resume
                </a>
              );
            })()}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '1.6rem', paddingLeft: '0.5rem' }}>Education</h3>
            
            {education.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', paddingLeft: '0.5rem' }}>No education records added yet.</p>
            ) : (
              education.map(edu => (
                <div key={edu.id} className="glass-card" style={{ padding: '1.8rem' }}>
                  <span className="accent-text" style={{ fontSize: '0.9rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                    {edu.duration}
                  </span>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.3rem' }}>{edu.degree}</h4>
                  <h5 style={{ color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.8rem', fontSize: '1rem' }}>
                    {edu.institution}
                  </h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{edu.details}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
