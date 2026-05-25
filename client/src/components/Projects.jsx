import React from 'react';
import { API_BASE_URL } from '../api';

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
          Here is a selection of web applications and creative designs I have developed.
        </p>
        
        {projects.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No projects added yet.</p>
        ) : (
          <div className="grid-3">
            {projects.map(project => {
              const imageUrl = project.image 
                ? (project.image.startsWith('http') ? project.image : `${API_BASE_URL}${project.image}`)
                : null;
                
              return (
                <div key={project.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                  {/* Card Image / Gradient Header */}
                  {imageUrl ? (
                    <div style={{ height: '200px', width: '100%', overflow: 'hidden', borderBottom: '1px solid var(--border-color)' }}>
                      <img 
                        src={imageUrl} 
                        alt={project.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-slow)' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    </div>
                  ) : (
                    <div style={{ 
                      height: '200px', 
                      width: '100%', 
                      background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--primary-glow) 50%, var(--secondary-glow) 100%)',
                      borderBottom: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}>
                      <span style={{ 
                        fontFamily: 'var(--font-heading)', 
                        fontSize: '2rem', 
                        fontWeight: 700, 
                        color: 'var(--text-main)', 
                        opacity: 0.85 
                      }}>
                        {project.title.split(' ').map(w => w[0]).join('').slice(0, 3)}
                      </span>
                    </div>
                  )}
                  
                  {/* Card Content */}
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.8rem' }}>{project.title}</h3>
                    
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', flexGrow: 1, lineHeight: 1.5 }}>
                      {project.description}
                    </p>
                    
                    {project.tags && project.tags.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.8rem' }}>
                        {project.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="tag-badge" style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn btn-secondary" 
                          style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', flex: 1 }}
                        >
                          GitHub
                        </a>
                      )}
                      {project.demo && (
                        <a 
                          href={project.demo} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn btn-primary" 
                          style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', flex: 1 }}
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
