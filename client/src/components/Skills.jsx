import React from 'react';

export default function Skills({ skills = [] }) {
  // Group skills by category
  const categories = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          Technical <span className="gradient-text">Skills</span>
        </h2>
        
        {skills.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No skills added yet.</p>
        ) : (
          <div className="grid-3">
            {Object.entries(categories).map(([category, items]) => (
              <div key={category} className="glass-card">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.8rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                  {category}
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {items.map(skill => (
                    <div key={skill.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.95rem' }}>
                        <span style={{ fontWeight: 500 }}>{skill.name}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{skill.level}%</span>
                      </div>
                      <div style={{ 
                        width: '100%', 
                        height: '6px', 
                        background: 'hsla(0, 0%, 100%, 0.05)', 
                        borderRadius: '50px',
                        overflow: 'hidden'
                      }}>
                        <div style={{ 
                          width: `${skill.level}%`, 
                          height: '100%', 
                          background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)', 
                          borderRadius: '50px' 
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
