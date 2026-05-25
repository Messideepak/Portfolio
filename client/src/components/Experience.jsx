import React from 'react';

export default function Experience({ experience = [] }) {
  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3.5rem', textAlign: 'center' }}>
          Work <span className="gradient-text">Experience</span>
        </h2>
        
        {experience.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No work experience added yet.</p>
        ) : (
          <div style={{ 
            maxWidth: '800px', 
            margin: '0 auto', 
            position: 'relative',
            paddingLeft: '2rem',
            borderLeft: '2px solid var(--border-color)'
          }}>
            {experience.map((exp, index) => (
              <div 
                key={exp.id} 
                className="glass-card" 
                style={{ 
                  marginBottom: index === experience.length - 1 ? 0 : '3rem',
                  position: 'relative',
                  padding: '2.2rem'
                }}
              >
                {/* Timeline node marker */}
                <div style={{
                  position: 'absolute',
                  left: '-2.7rem',
                  top: '2.5rem',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: 'var(--bg-primary)',
                  border: '4px solid var(--primary)',
                  boxShadow: '0 0 10px var(--primary-glow)'
                }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.2rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.45rem', marginBottom: '0.2rem' }}>{exp.role}</h3>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--accent)', fontWeight: 500 }}>{exp.company}</h4>
                  </div>
                  <span className="tag-badge" style={{ fontSize: '0.85rem' }}>{exp.duration}</span>
                </div>
                
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.8rem', fontSize: '1rem', lineHeight: 1.6 }}>
                  {exp.description}
                </p>
                
                {exp.skills && exp.skills.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {exp.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx} 
                        style={{ 
                          fontSize: '0.75rem', 
                          padding: '0.25rem 0.6rem', 
                          background: 'hsla(0, 0%, 100%, 0.04)', 
                          border: '1px solid var(--border-color)', 
                          borderRadius: '4px',
                          color: 'var(--text-muted)' 
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
