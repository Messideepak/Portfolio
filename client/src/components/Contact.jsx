import React, { useState } from 'react';

export default function Contact({ profile = {} }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    
    // Simulate email receipt
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3.5rem', textAlign: 'center' }}>
          Get In <span className="gradient-text">Touch</span>
        </h2>
        
        <div className="grid-2">
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--text-main)' }}>Contact Details</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Feel free to reach out to me for collaboration opportunities, project inquiries, or just to say hello!
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="accent-text" style={{ fontSize: '1.5rem', width: '30px' }}>✉</span>
                <div>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</span>
                  <a href={`mailto:${profile.email}`} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>
                    {profile.email || 'your.email@example.com'}
                  </a>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="accent-text" style={{ fontSize: '1.5rem', width: '30px' }}>📞</span>
                <div>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Phone</span>
                  <span style={{ fontWeight: 500 }}>{profile.phone || '+1 (555) 000-0000'}</span>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="accent-text" style={{ fontSize: '1.5rem', width: '30px' }}>📍</span>
                <div>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</span>
                  <span style={{ fontWeight: 500 }}>{profile.location || 'Your Location'}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ borderRadius: '8px', padding: '0.6rem 1.2rem' }}>
                  GitHub
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ borderRadius: '8px', padding: '0.6rem 1.2rem' }}>
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          <div className="glass-card">
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1.8rem' }}>Send a Message</h3>
            
            {submitted ? (
              <div style={{ 
                padding: '2rem 1rem', 
                textAlign: 'center', 
                background: 'hsla(160, 85%, 45%, 0.1)', 
                border: '1px solid var(--accent)', 
                borderRadius: '8px' 
              }}>
                <span style={{ fontSize: '2.5rem', color: 'var(--accent)', display: 'block', marginBottom: '1rem' }}>✓</span>
                <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Message Sent!</h4>
                <p style={{ color: 'var(--text-muted)' }}>Thank you for reaching out. I'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    placeholder="your.email@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    className="form-textarea" 
                    placeholder="Your Message..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
