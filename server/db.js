const fs = require('fs').promises;
const path = require('path');

const dbPath = path.join(__dirname, '../database.json');

async function readDb() {
  try {
    const data = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database file, returning empty schema:', error);
    return {
      profile: {},
      skills: [],
      experience: [],
      education: [],
      projects: []
    };
  }
}

async function writeDb(data) {
  const tempPath = dbPath + '.tmp';
  try {
    await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf8');
    await fs.rename(tempPath, dbPath);
    return true;
  } catch (error) {
    console.error('Error writing database file:', error);
    try {
      await fs.unlink(tempPath);
    } catch (_) {}
    throw error;
  }
}

module.exports = {
  // Public Fetch
  getAllData: async () => {
    return await readDb();
  },

  // Profile CRUD
  getProfile: async () => {
    const db = await readDb();
    return db.profile || {};
  },
  updateProfile: async (profileData) => {
    const db = await readDb();
    db.profile = { ...db.profile, ...profileData };
    await writeDb(db);
    return db.profile;
  },

  // Skills CRUD
  getSkills: async () => {
    const db = await readDb();
    return db.skills || [];
  },
  addSkill: async (skill) => {
    const db = await readDb();
    db.skills = db.skills || [];
    const newId = db.skills.length > 0 ? Math.max(...db.skills.map(s => s.id)) + 1 : 1;
    const newSkill = { id: newId, ...skill };
    db.skills.push(newSkill);
    await writeDb(db);
    return newSkill;
  },
  updateSkill: async (id, updatedSkill) => {
    const db = await readDb();
    db.skills = db.skills || [];
    const index = db.skills.findIndex(s => s.id === parseInt(id));
    if (index === -1) throw new Error('Skill not found');
    db.skills[index] = { ...db.skills[index], ...updatedSkill, id: parseInt(id) };
    await writeDb(db);
    return db.skills[index];
  },
  deleteSkill: async (id) => {
    const db = await readDb();
    db.skills = db.skills || [];
    const initialLength = db.skills.length;
    db.skills = db.skills.filter(s => s.id !== parseInt(id));
    if (db.skills.length === initialLength) throw new Error('Skill not found');
    await writeDb(db);
    return true;
  },

  // Experience CRUD
  getExperience: async () => {
    const db = await readDb();
    return db.experience || [];
  },
  addExperience: async (exp) => {
    const db = await readDb();
    db.experience = db.experience || [];
    const newId = db.experience.length > 0 ? Math.max(...db.experience.map(e => e.id)) + 1 : 1;
    const newExp = { id: newId, ...exp };
    db.experience.push(newExp);
    await writeDb(db);
    return newExp;
  },
  updateExperience: async (id, updatedExp) => {
    const db = await readDb();
    db.experience = db.experience || [];
    const index = db.experience.findIndex(e => e.id === parseInt(id));
    if (index === -1) throw new Error('Experience not found');
    db.experience[index] = { ...db.experience[index], ...updatedExp, id: parseInt(id) };
    await writeDb(db);
    return db.experience[index];
  },
  deleteExperience: async (id) => {
    const db = await readDb();
    db.experience = db.experience || [];
    const initialLength = db.experience.length;
    db.experience = db.experience.filter(e => e.id !== parseInt(id));
    if (db.experience.length === initialLength) throw new Error('Experience not found');
    await writeDb(db);
    return true;
  },

  // Education CRUD
  getEducation: async () => {
    const db = await readDb();
    return db.education || [];
  },
  addEducation: async (edu) => {
    const db = await readDb();
    db.education = db.education || [];
    const newId = db.education.length > 0 ? Math.max(...db.education.map(e => e.id)) + 1 : 1;
    const newEdu = { id: newId, ...edu };
    db.education.push(newEdu);
    await writeDb(db);
    return newEdu;
  },
  updateEducation: async (id, updatedEdu) => {
    const db = await readDb();
    db.education = db.education || [];
    const index = db.education.findIndex(e => e.id === parseInt(id));
    if (index === -1) throw new Error('Education item not found');
    db.education[index] = { ...db.education[index], ...updatedEdu, id: parseInt(id) };
    await writeDb(db);
    return db.education[index];
  },
  deleteEducation: async (id) => {
    const db = await readDb();
    db.education = db.education || [];
    const initialLength = db.education.length;
    db.education = db.education.filter(e => e.id !== parseInt(id));
    if (db.education.length === initialLength) throw new Error('Education item not found');
    await writeDb(db);
    return true;
  },

  // Projects CRUD
  getProjects: async () => {
    const db = await readDb();
    return db.projects || [];
  },
  addProject: async (project) => {
    const db = await readDb();
    db.projects = db.projects || [];
    const newId = db.projects.length > 0 ? Math.max(...db.projects.map(p => p.id)) + 1 : 1;
    const newProj = { id: newId, ...project };
    db.projects.push(newProj);
    await writeDb(db);
    return newProj;
  },
  updateProject: async (id, updatedProj) => {
    const db = await readDb();
    db.projects = db.projects || [];
    const index = db.projects.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error('Project not found');
    db.projects[index] = { ...db.projects[index], ...updatedProj, id: parseInt(id) };
    await writeDb(db);
    return db.projects[index];
  },
  deleteProject: async (id) => {
    const db = await readDb();
    db.projects = db.projects || [];
    const initialLength = db.projects.length;
    db.projects = db.projects.filter(p => p.id !== parseInt(id));
    if (db.projects.length === initialLength) throw new Error('Project not found');
    await writeDb(db);
    return true;
  }
};
