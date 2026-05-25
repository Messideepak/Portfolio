export const API_BASE_URL = 'http://localhost:5000';

function getHeaders() {
  const headers = {
    'Content-Type': 'application/json'
  };
  const token = localStorage.getItem('admin_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, options);
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed with status ${response.status}`);
  }
  
  return response.json();
}

export const api = {
  // Public Endpoint
  getPortfolioData: () => request('/api/portfolio'),
  
  // Auth
  login: async (password) => {
    const res = await request('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    if (res.token) {
      localStorage.setItem('admin_token', res.token);
    }
    return res;
  },
  
  logout: () => {
    localStorage.removeItem('admin_token');
  },
  
  isAuthenticated: () => {
    return !!localStorage.getItem('admin_token');
  },

  // Admin Profile
  updateProfile: (profileData) => request('/api/admin/profile', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(profileData)
  }),

  // Admin Skills
  addSkill: (skill) => request('/api/admin/skills', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(skill)
  }),
  updateSkill: (id, skill) => request(`/api/admin/skills/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(skill)
  }),
  deleteSkill: (id) => request(`/api/admin/skills/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  }),

  // Admin Experience
  addExperience: (exp) => request('/api/admin/experience', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(exp)
  }),
  updateExperience: (id, exp) => request(`/api/admin/experience/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(exp)
  }),
  deleteExperience: (id) => request(`/api/admin/experience/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  }),

  // Admin Education
  addEducation: (edu) => request('/api/admin/education', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(edu)
  }),
  updateEducation: (id, edu) => request(`/api/admin/education/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(edu)
  }),
  deleteEducation: (id) => request(`/api/admin/education/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  }),

  // Admin Projects
  addProject: (project) => request('/api/admin/projects', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(project)
  }),
  updateProject: (id, project) => request(`/api/admin/projects/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(project)
  }),
  deleteProject: (id) => request(`/api/admin/projects/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  }),

  // Upload Project Image
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const token = localStorage.getItem('admin_token');
    const response = await fetch(`${API_BASE_URL}/api/admin/upload`, {
      method: 'POST',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      body: formData
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to upload image');
    }
    
    return response.json();
  }
  ,

  // Upload Resume PDF
  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append('resume', file);

    const token = localStorage.getItem('admin_token');
    const response = await fetch(`${API_BASE_URL}/api/admin/uploadResume`, {
      method: 'POST',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      body: formData
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to upload resume');
    }

    return response.json();
  }
};
