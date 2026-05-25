const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// Generate bcrypt hash on startup for secure admin login
const ADMIN_PASSWORD_HASH = bcrypt.hashSync(ADMIN_PASSWORD, 10);

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

// JWT Verification Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// Multer Upload Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only images (JPEG, PNG, WEBP, GIF) are allowed'));
  }
});

// --- API ROUTES ---

// 1. PUBLIC ROUTES

// Get entire portfolio data
app.get('/api/portfolio', async (req, res) => {
  try {
    const data = await db.getAllData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve portfolio data' });
  }
});

// Admin Login
app.post('/api/login', (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ error: 'Password is required' });
  }

  const isMatch = bcrypt.compareSync(password, ADMIN_PASSWORD_HASH);
  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid admin password' });
  }

  // Password matches, generate JWT
  const token = jwt.sign({ admin: true }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, message: 'Login successful' });
});


// 2. ADMIN PROTECTED ROUTES (Require authenticateToken)

// Update Profile info
app.put('/api/admin/profile', authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateProfile(req.body);
    res.json({ message: 'Profile updated successfully', data: updated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Skills Endpoints
app.post('/api/admin/skills', authenticateToken, async (req, res) => {
  try {
    const { name, category, level } = req.body;
    if (!name || !category || level === undefined) {
      return res.status(400).json({ error: 'Missing name, category, or level' });
    }
    const newSkill = await db.addSkill({ name, category, level: parseInt(level) });
    res.status(201).json({ message: 'Skill added', data: newSkill });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add skill' });
  }
});

app.put('/api/admin/skills/:id', authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateSkill(req.params.id, req.body);
    res.json({ message: 'Skill updated', data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update skill' });
  }
});

app.delete('/api/admin/skills/:id', authenticateToken, async (req, res) => {
  try {
    await db.deleteSkill(req.params.id);
    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete skill' });
  }
});

// Experience Endpoints
app.post('/api/admin/experience', authenticateToken, async (req, res) => {
  try {
    const { company, role, duration, description, skills } = req.body;
    if (!company || !role || !duration) {
      return res.status(400).json({ error: 'Missing company, role, or duration' });
    }
    const newExp = await db.addExperience({
      company,
      role,
      duration,
      description: description || '',
      skills: Array.isArray(skills) ? skills : []
    });
    res.status(201).json({ message: 'Experience added', data: newExp });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add experience' });
  }
});

app.put('/api/admin/experience/:id', authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateExperience(req.params.id, req.body);
    res.json({ message: 'Experience updated', data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update experience' });
  }
});

app.delete('/api/admin/experience/:id', authenticateToken, async (req, res) => {
  try {
    await db.deleteExperience(req.params.id);
    res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete experience' });
  }
});

// Education Endpoints
app.post('/api/admin/education', authenticateToken, async (req, res) => {
  try {
    const { institution, degree, duration, details } = req.body;
    if (!institution || !degree || !duration) {
      return res.status(400).json({ error: 'Missing institution, degree, or duration' });
    }
    const newEdu = await db.addEducation({
      institution,
      degree,
      duration,
      details: details || ''
    });
    res.status(201).json({ message: 'Education item added', data: newEdu });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add education' });
  }
});

app.put('/api/admin/education/:id', authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateEducation(req.params.id, req.body);
    res.json({ message: 'Education item updated', data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update education' });
  }
});

app.delete('/api/admin/education/:id', authenticateToken, async (req, res) => {
  try {
    await db.deleteEducation(req.params.id);
    res.json({ message: 'Education item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete education' });
  }
});

// Projects Endpoints
app.post('/api/admin/projects', authenticateToken, async (req, res) => {
  try {
    const { title, description, image, tags, github, demo } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Missing title or description' });
    }
    const newProj = await db.addProject({
      title,
      description,
      image: image || '',
      tags: Array.isArray(tags) ? tags : [],
      github: github || '',
      demo: demo || ''
    });
    res.status(201).json({ message: 'Project added', data: newProj });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add project' });
  }
});

app.put('/api/admin/projects/:id', authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateProject(req.params.id, req.body);
    res.json({ message: 'Project updated', data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update project' });
  }
});

app.delete('/api/admin/projects/:id', authenticateToken, async (req, res) => {
  try {
    await db.deleteProject(req.params.id);
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete project' });
  }
});

// Image Upload Endpoint
app.post('/api/admin/upload', authenticateToken, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({ message: 'Image uploaded successfully', imageUrl: fileUrl });
});

// Resume (PDF) Upload Endpoint
const resumeUpload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /\.pdf$/i;
    const extname = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype === 'application/pdf';
    if (extname && mimetype) return cb(null, true);
    cb(new Error('Only PDF files are allowed for resume upload'));
  }
});

app.post('/api/admin/uploadResume', authenticateToken, resumeUpload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No resume file uploaded' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    // Persist resume URL to profile in database
    try {
      const updated = await db.updateProfile({ resumeUrl: fileUrl });
      return res.json({ message: 'Resume uploaded successfully', resumeUrl: fileUrl, profile: updated });
    } catch (err) {
      return res.status(500).json({ error: 'Uploaded but failed to update profile' });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to upload resume' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
