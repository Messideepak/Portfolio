import React, { useState } from 'react';
import { api } from '../api';

export default function AdminDashboard({ data = {}, onDataChange }) {
  const [activeTab, setActiveTab] = useState('profile');
  
  // Modal States
  const [modalType, setModalType] = useState(null); // 'skill' | 'experience' | 'education' | 'project'
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit'
  const [currentItemId, setCurrentItemId] = useState(null);
  
  // Loading & Error States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form States
  const [profileForm, setProfileForm] = useState({ ...data.profile });
  
  const [skillForm, setSkillForm] = useState({ name: '', category: 'Frontend', level: 80 });
  
  const [expForm, setExpForm] = useState({ company: '', role: '', duration: '', description: '', skills: '' });
  
  const [eduForm, setEduForm] = useState({ institution: '', degree: '', duration: '', details: '' });
  
  const [projForm, setProjForm] = useState({ title: '', description: '', image: '', tags: '', github: '', demo: '' });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  // Show status helper
  const showFeedback = (success, err = '') => {
    if (success) {
      setSuccessMsg(success);
      setTimeout(() => setSuccessMsg(''), 3000);
    }
    if (err) {
      setError(err);
      setTimeout(() => setError(''), 4000);
    }
  };

  // --- SUBMIT HANDLERS ---

  // 1. Profile Update
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.updateProfile(profileForm);
      onDataChange({ ...data, profile: res.data });
      showFeedback('Profile updated successfully!');
    } catch (err) {
      showFeedback('', err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // 2. Skill Submit
  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (modalMode === 'add') {
        const res = await api.addSkill(skillForm);
        onDataChange({ ...data, skills: [...(data.skills || []), res.data] });
        showFeedback('Skill added successfully!');
      } else {
        const res = await api.updateSkill(currentItemId, skillForm);
        onDataChange({
          ...data,
          skills: data.skills.map(s => s.id === currentItemId ? res.data : s)
        });
        showFeedback('Skill updated successfully!');
      }
      closeModal();
    } catch (err) {
      showFeedback('', err.message || 'Failed to save skill');
    } finally {
      setLoading(false);
    }
  };

  // 3. Experience Submit
  const handleExpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formattedExp = {
      ...expForm,
      skills: expForm.skills ? expForm.skills.split(',').map(s => s.trim()).filter(Boolean) : []
    };
    try {
      if (modalMode === 'add') {
        const res = await api.addExperience(formattedExp);
        onDataChange({ ...data, experience: [...(data.experience || []), res.data] });
        showFeedback('Experience added successfully!');
      } else {
        const res = await api.updateExperience(currentItemId, formattedExp);
        onDataChange({
          ...data,
          experience: data.experience.map(e => e.id === currentItemId ? res.data : e)
        });
        showFeedback('Experience updated successfully!');
      }
      closeModal();
    } catch (err) {
      showFeedback('', err.message || 'Failed to save experience');
    } finally {
      setLoading(false);
    }
  };

  // 4. Education Submit
  const handleEduSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (modalMode === 'add') {
        const res = await api.addEducation(eduForm);
        onDataChange({ ...data, education: [...(data.education || []), res.data] });
        showFeedback('Education item added successfully!');
      } else {
        const res = await api.updateEducation(currentItemId, eduForm);
        onDataChange({
          ...data,
          education: data.education.map(e => e.id === currentItemId ? res.data : e)
        });
        showFeedback('Education item updated successfully!');
      }
      closeModal();
    } catch (err) {
      showFeedback('', err.message || 'Failed to save education');
    } finally {
      setLoading(false);
    }
  };

  // 5. Project Submit
  const handleProjSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formattedProj = {
      ...projForm,
      tags: projForm.tags ? projForm.tags.split(',').map(t => t.trim()).filter(Boolean) : []
    };
    try {
      if (modalMode === 'add') {
        const res = await api.addProject(formattedProj);
        onDataChange({ ...data, projects: [...(data.projects || []), res.data] });
        showFeedback('Project added successfully!');
      } else {
        const res = await api.updateProject(currentItemId, formattedProj);
        onDataChange({
          ...data,
          projects: data.projects.map(p => p.id === currentItemId ? res.data : p)
        });
        showFeedback('Project updated successfully!');
      }
      closeModal();
    } catch (err) {
      showFeedback('', err.message || 'Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  // --- DELETE HANDLERS ---
  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      if (type === 'skill') {
        await api.deleteSkill(id);
        onDataChange({ ...data, skills: data.skills.filter(s => s.id !== id) });
        showFeedback('Skill deleted successfully!');
      } else if (type === 'experience') {
        await api.deleteExperience(id);
        onDataChange({ ...data, experience: data.experience.filter(e => e.id !== id) });
        showFeedback('Experience deleted successfully!');
      } else if (type === 'education') {
        await api.deleteEducation(id);
        onDataChange({ ...data, education: data.education.filter(e => e.id !== id) });
        showFeedback('Education item deleted successfully!');
      } else if (type === 'project') {
        await api.deleteProject(id);
        onDataChange({ ...data, projects: data.projects.filter(p => p.id !== id) });
        showFeedback('Project deleted successfully!');
      }
    } catch (err) {
      showFeedback('', err.message || 'Deletion failed');
    }
  };

  // --- IMAGE UPLOAD ---
  const handleImageFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const res = await api.uploadImage(file);
      setProjForm(prev => ({ ...prev, image: res.imageUrl }));
      showFeedback('Image uploaded successfully!');
    } catch (err) {
      showFeedback('', err.message || 'Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  // --- MODAL UTILS ---
  const openModal = (type, mode, item = null) => {
    setModalType(type);
    setModalMode(mode);
    setCurrentItemId(item ? item.id : null);

    if (type === 'skill') {
      setSkillForm(item ? { name: item.name, category: item.category, level: item.level } : { name: '', category: 'Frontend', level: 80 });
    } else if (type === 'experience') {
      setExpForm(item ? { company: item.company, role: item.role, duration: item.duration, description: item.description, skills: (item.skills || []).join(', ') } : { company: '', role: '', duration: '', description: '', skills: '' });
    } else if (type === 'education') {
      setEduForm(item ? { institution: item.institution, degree: item.degree, duration: item.duration, details: item.details } : { institution: '', degree: '', duration: '', details: '' });
    } else if (type === 'project') {
      setProjForm(item ? { title: item.title, description: item.description, image: item.image, tags: (item.tags || []).join(', '), github: item.github, demo: item.demo } : { title: '', description: '', image: '', tags: '', github: '', demo: '' });
    }
  };

  const closeModal = () => {
    setModalType(null);
    setCurrentItemId(null);
  };

  return (
    <section className="section" style={{ minHeight: '100vh', paddingTop: '7rem' }}>
      <div className="container">
        
        {/* Alerts */}
        <div style={{ position: 'fixed', top: '5.5rem', right: '2rem', zIndex: 999, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {successMsg && (
            <div style={{ padding: '0.8rem 1.5rem', background: 'rgba(50, 200, 120, 0.15)', border: '1px solid var(--accent)', color: 'var(--text-main)', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
              {successMsg}
            </div>
          )}
          {error && (
            <div style={{ padding: '0.8rem 1.5rem', background: 'rgba(220, 50, 50, 0.15)', border: '1px solid rgb(220, 50, 50)', color: 'var(--text-main)', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
              {error}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2.2rem' }}>
            Portfolio <span className="gradient-text">Dashboard</span>
          </h2>
          <span className="tag-badge" style={{ fontSize: '0.9rem' }}>GUI Editor Mode</span>
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }} className="grid-2">
          
          {/* Tab Selection */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {['profile', 'skills', 'experience', 'education', 'projects'].map(tab => (
              <button
                key={tab}
                className="btn"
                style={{
                  justifyContent: 'flex-start',
                  width: '100%',
                  background: activeTab === tab ? 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' : 'var(--bg-card)',
                  color: 'var(--text-main)',
                  border: activeTab === tab ? 'none' : '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '1rem 1.5rem',
                  textTransform: 'capitalize'
                }}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Main Dashboard Sheet */}
          <div className="glass-card" style={{ flexGrow: 3, minHeight: '500px' }}>
            
            {/* 1. Profile Editing */}
            {activeTab === 'profile' && (
              <form onSubmit={handleProfileSubmit}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>Edit Profile Information</h3>
                
                <div className="grid-2" style={{ gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-input" value={profileForm.name || ''} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Professional Title</label>
                    <input type="text" className="form-input" value={profileForm.title || ''} onChange={e => setProfileForm({ ...profileForm, title: e.target.value })} required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Short Bio (Hero Section)</label>
                  <input type="text" className="form-input" value={profileForm.bio || ''} onChange={e => setProfileForm({ ...profileForm, bio: e.target.value })} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Biography Details (About Section)</label>
                  <textarea className="form-textarea" value={profileForm.about || ''} onChange={e => setProfileForm({ ...profileForm, about: e.target.value })} required />
                </div>

                <div className="grid-2" style={{ gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-input" value={profileForm.email || ''} onChange={e => setProfileForm({ ...profileForm, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-input" value={profileForm.phone || ''} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">Location</label>
                    <input type="text" className="form-input" value={profileForm.location || ''} onChange={e => setProfileForm({ ...profileForm, location: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">GitHub URL</label>
                    <input type="url" className="form-input" value={profileForm.github || ''} onChange={e => setProfileForm({ ...profileForm, github: e.target.value })} />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label">LinkedIn URL</label>
                    <input type="url" className="form-input" value={profileForm.linkedin || ''} onChange={e => setProfileForm({ ...profileForm, linkedin: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Resume Document URL</label>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <input type="text" className="form-input" placeholder="e.g. /uploads/my_resume.pdf" value={profileForm.resumeUrl || ''} onChange={e => setProfileForm({ ...profileForm, resumeUrl: e.target.value })} style={{ flex: 1 }} />

                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={async (e) => {
                          const file = e.target.files[0];
                          if (!file) return;
                          setUploadingResume(true);
                          try {
                            const res = await api.uploadResume(file);
                            // API returns { resumeUrl, profile }
                            const newUrl = res.resumeUrl || (res.profile && res.profile.resumeUrl) || '';
                            setProfileForm(prev => ({ ...prev, resumeUrl: newUrl }));
                            onDataChange({ ...data, profile: res.profile || { ...(data.profile || {}), resumeUrl: newUrl } });
                            showFeedback('Resume uploaded successfully!');
                          } catch (err) {
                            showFeedback('', err.message || 'Failed to upload resume');
                          } finally {
                            setUploadingResume(false);
                          }
                        }}
                        style={{ width: 1, height: 1, opacity: 0, position: 'absolute', pointerEvents: 'none' }}
                        id="resume-file-input"
                      />

                      <label htmlFor="resume-file-input" className="btn btn-secondary" style={{ padding: '0.5rem 0.9rem', borderRadius: '8px', cursor: 'pointer' }}>
                        {uploadingResume ? 'Uploading...' : '↑ Upload PDF'}
                      </label>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
                  {loading ? 'Saving Profile...' : 'Save Changes'}
                </button>
              </form>
            )}

            {/* 2. Skills Editing */}
            {activeTab === 'skills' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                  <h3 style={{ fontSize: '1.5rem' }}>Manage Skills</h3>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => openModal('skill', 'add')}>
                    + Add Skill
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {(data.skills || []).map(skill => (
                    <div key={skill.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'hsla(0, 0%, 100%, 0.02)', padding: '1rem 1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                      <div>
                        <span style={{ fontWeight: 600, marginRight: '1rem' }}>{skill.name}</span>
                        <span className="tag-badge" style={{ fontSize: '0.75rem', marginRight: '0.5rem' }}>{skill.category}</span>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Level: {skill.level}%</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openModal('skill', 'edit', skill)}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleDelete('skill', skill.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                  {(data.skills || []).length === 0 && (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No skills items. Click "+ Add Skill" to start.</p>
                  )}
                </div>
              </div>
            )}

            {/* 3. Experience Editing */}
            {activeTab === 'experience' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                  <h3 style={{ fontSize: '1.5rem' }}>Manage Experience</h3>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => openModal('experience', 'add')}>
                    + Add Experience
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {(data.experience || []).map(exp => (
                    <div key={exp.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: 'hsla(0, 0%, 100%, 0.02)', padding: '1.2rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                      <div style={{ flex: 1, paddingRight: '1rem' }}>
                        <h4 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{exp.role} <span style={{ color: 'var(--accent)', fontWeight: 500 }}>@ {exp.company}</span></h4>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>{exp.duration}</span>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineClamp: 2, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {exp.description}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openModal('experience', 'edit', exp)}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleDelete('experience', exp.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                  {(data.experience || []).length === 0 && (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No experience logs. Click "+ Add Experience" to start.</p>
                  )}
                </div>
              </div>
            )}

            {/* 4. Education Editing */}
            {activeTab === 'education' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                  <h3 style={{ fontSize: '1.5rem' }}>Manage Education</h3>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => openModal('education', 'add')}>
                    + Add Education
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {(data.education || []).map(edu => (
                    <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'hsla(0, 0%, 100%, 0.02)', padding: '1.2rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                      <div>
                        <h4 style={{ fontSize: '1.15rem' }}>{edu.degree}</h4>
                        <h5 style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 500 }}>{edu.institution} | {edu.duration}</h5>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openModal('education', 'edit', edu)}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleDelete('education', edu.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                  {(data.education || []).length === 0 && (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No education records. Click "+ Add Education" to start.</p>
                  )}
                </div>
              </div>
            )}

            {/* 5. Projects Editing */}
            {activeTab === 'projects' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                  <h3 style={{ fontSize: '1.5rem' }}>Manage Projects</h3>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => openModal('project', 'add')}>
                    + Add Project
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {(data.projects || []).map(project => (
                    <div key={project.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'hsla(0, 0%, 100%, 0.02)', padding: '1.2rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {project.image && (
                          <img src={project.image.startsWith('http') ? project.image : `${api.API_BASE_URL || 'http://localhost:5000'}${project.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                        )}
                        <div>
                          <h4 style={{ fontSize: '1.15rem' }}>{project.title}</h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '400px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{project.description}</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => openModal('project', 'edit', project)}>Edit</button>
                        <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleDelete('project', project.id)}>Delete</button>
                      </div>
                    </div>
                  ))}
                  {(data.projects || []).length === 0 && (
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No projects items. Click "+ Add Project" to start.</p>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* --- MODAL DIALOGS --- */}
        {modalType !== null && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{modalMode === 'add' ? 'Add' : 'Edit'} {modalType}</h3>
                <button className="close-btn" onClick={closeModal}>&times;</button>
              </div>
              
              <div className="modal-body">
                
                {/* 1. Skill Form */}
                {modalType === 'skill' && (
                  <form onSubmit={handleSkillSubmit}>
                    <div className="form-group">
                      <label className="form-label">Skill Name</label>
                      <input type="text" className="form-input" placeholder="e.g. React" value={skillForm.name} onChange={e => setSkillForm({ ...skillForm, name: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <select className="form-select" value={skillForm.category} onChange={e => setSkillForm({ ...skillForm, category: e.target.value })}>
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="Tools">Tools</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Proficiency Level ({skillForm.level}%)</label>
                      <input type="range" min="0" max="100" className="form-input" value={skillForm.level} onChange={e => setSkillForm({ ...skillForm, level: parseInt(e.target.value) })} style={{ padding: 0 }} />
                    </div>
                    <div className="modal-footer" style={{ padding: '1rem 0 0 0', border: 'none' }}>
                      <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                      <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Skill'}</button>
                    </div>
                  </form>
                )}

                {/* 2. Experience Form */}
                {modalType === 'experience' && (
                  <form onSubmit={handleExpSubmit}>
                    <div className="grid-2" style={{ gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input type="text" className="form-input" value={expForm.company} onChange={e => setExpForm({ ...expForm, company: e.target.value })} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Job Role</label>
                        <input type="text" className="form-input" value={expForm.role} onChange={e => setExpForm({ ...expForm, role: e.target.value })} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Duration</label>
                      <input type="text" className="form-input" placeholder="e.g. 2024 - Present" value={expForm.duration} onChange={e => setExpForm({ ...expForm, duration: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Job Description</label>
                      <textarea className="form-textarea" value={expForm.description} onChange={e => setExpForm({ ...expForm, description: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Technologies Used (Comma-separated)</label>
                      <input type="text" className="form-input" placeholder="React, CSS, Git" value={expForm.skills} onChange={e => setExpForm({ ...expForm, skills: e.target.value })} />
                    </div>
                    <div className="modal-footer" style={{ padding: '1rem 0 0 0', border: 'none' }}>
                      <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                      <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Experience'}</button>
                    </div>
                  </form>
                )}

                {/* 3. Education Form */}
                {modalType === 'education' && (
                  <form onSubmit={handleEduSubmit}>
                    <div className="form-group">
                      <label className="form-label">Institution Name</label>
                      <input type="text" className="form-input" value={eduForm.institution} onChange={e => setEduForm({ ...eduForm, institution: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Degree/Certificate</label>
                      <input type="text" className="form-input" placeholder="e.g. B.S. in Computer Science" value={eduForm.degree} onChange={e => setEduForm({ ...eduForm, degree: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Duration</label>
                      <input type="text" className="form-input" placeholder="e.g. 2018 - 2022" value={eduForm.duration} onChange={e => setEduForm({ ...eduForm, duration: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Details / Achievements</label>
                      <textarea className="form-textarea" value={eduForm.details} onChange={e => setEduForm({ ...eduForm, details: e.target.value })} />
                    </div>
                    <div className="modal-footer" style={{ padding: '1rem 0 0 0', border: 'none' }}>
                      <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                      <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Education'}</button>
                    </div>
                  </form>
                )}

                {/* 4. Project Form */}
                {modalType === 'project' && (
                  <form onSubmit={handleProjSubmit}>
                    <div className="form-group">
                      <label className="form-label">Project Title</label>
                      <input type="text" className="form-input" value={projForm.title} onChange={e => setProjForm({ ...projForm, title: e.target.value })} required />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Description</label>
                      <textarea className="form-textarea" value={projForm.description} onChange={e => setProjForm({ ...projForm, description: e.target.value })} required />
                    </div>

                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label className="form-label">Project Image</label>
                      
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {/* File Upload Trigger */}
                        <div style={{ flex: 1 }}>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleImageFileChange} 
                            style={{ display: 'none' }} 
                            id="project-image-file" 
                            disabled={uploadingImage}
                          />
                          <label 
                            htmlFor="project-image-file" 
                            className="btn btn-secondary" 
                            style={{ width: '100%', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem' }}
                          >
                            {uploadingImage ? 'Uploading Image...' : '↑ Upload Image File'}
                          </label>
                        </div>
                        
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>OR</span>
                        
                        {/* Manual Path */}
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="e.g. /uploads/image.jpg" 
                          value={projForm.image} 
                          onChange={e => setProjForm({ ...projForm, image: e.target.value })} 
                          style={{ flex: 2 }}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Tags (Comma-separated)</label>
                      <input type="text" className="form-input" placeholder="React, Node.js, Express" value={projForm.tags} onChange={e => setProjForm({ ...projForm, tags: e.target.value })} />
                    </div>

                    <div className="grid-2" style={{ gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">GitHub URL</label>
                        <input type="url" className="form-input" placeholder="https://github.com/..." value={projForm.github} onChange={e => setProjForm({ ...projForm, github: e.target.value })} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Live Demo URL</label>
                        <input type="url" className="form-input" placeholder="https://..." value={projForm.demo} onChange={e => setProjForm({ ...projForm, demo: e.target.value })} />
                      </div>
                    </div>

                    <div className="modal-footer" style={{ padding: '1rem 0 0 0', border: 'none' }}>
                      <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                      <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Project'}</button>
                    </div>
                  </form>
                )}

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
