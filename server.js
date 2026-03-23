const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── DATA ──────────────────────────────────────────────────────────────────────

const profile = {
  name: "Muskan Chauhan",
  role: "AI/ML Developer",
  tagline: "B.Tech CSE (AI & ML) · Dronacharya College of Engineering",
  location: "Haryana, India",
  email: "mc6968504@gmail.com",
  github: "https://github.com/muskan-code-sketch",
  linkedin: "https://www.linkedin.com/in/muskan-chauhan-180698326/",
  cgpa: 8.95,
  repos: 11,
  courses: 19,
  bio: [
    "First-year B.Tech student in Computer Science (AI & ML) at Dronacharya College of Engineering, Khetawas — achieving 8.95 CGPA in the first semester.",
    "Passionate about data-driven problem solving — from predictive models and web scrapers to interactive data apps. I love turning raw data into meaningful insights.",
    "Selected for Infosys Virtual Internship 6.0, where I completed 19 AI & ML courses and worked on the AI Price Optima pricing analytics project."
  ]
};

const education = [
  {
    id: 1,
    institution: "Dronacharya College of Engineering",
    degree: "B.Tech — CSE (AI & ML)",
    year: "2024–Present",
    score: "8.95",
    scoreLabel: "CGPA"
  },
  {
    id: 2,
    institution: "CCS Sr.Sec School",
    degree: "Class XII — CBSE",
    year: "Completed",
    score: "90.2%",
    scoreLabel: "Score"
  },
  {
    id: 3,
    institution: "Dronacharya Sr.Sec School",
    degree: "Class X — HBSE",
    year: "Completed",
    score: "96.8%",
    scoreLabel: "Score"
  }
];

const skills = [
  {
    id: 1,
    category: "Programming",
    icon: "🐍",
    color: "orange",
    items: ["Python", "C", "HTML", "CSS", "JavaScript"]
  },
  {
    id: 2,
    category: "Data Science",
    icon: "📊",
    color: "blue",
    items: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn", "Streamlit"]
  },
  {
    id: 3,
    category: "Machine Learning",
    icon: "🤖",
    color: "green",
    items: ["Regression", "Classification", "Predictive Modeling", "Model Evaluation", "Feature Engineering"]
  }
];

const skillBars = [
  { name: "Python", level: 92 },
  { name: "Machine Learning", level: 80 },
  { name: "Data Analysis", level: 85 },
  { name: "Web Development", level: 70 },
  { name: "Scikit-learn", level: 78 },
  { name: "Data Visualization", level: 82 }
];

const projects = [
  {
    id: 1,
    featured: true,
    num: "★ FEATURED · INFOSYS INTERNSHIP 6.0",
    title: "AI Price Optima",
    description: "A predictive model to analyse product pricing and promotional strategies. Built during the Infosys Virtual Internship 6.0 — involved full ML pipeline: data cleaning, feature engineering, regression modelling, and revenue prediction to support data-driven pricing decisions.",
    stack: ["Python", "Scikit-learn", "Pandas", "Regression", "Data Analysis"],
    github: "https://github.com/muskan-code-sketch"
  },
  {
    id: 2,
    featured: false,
    num: "PROJECT 02",
    title: "Expense Tracker App",
    description: "An interactive personalised expense tracker web app. Users can add, save, and load expenses with multiple visualisation options to analyse spending patterns. Deployed via Streamlit.",
    stack: ["Python", "Streamlit", "Pandas", "Matplotlib"],
    github: "https://github.com/muskan-code-sketch/expense-tracker-streamlit"
  },
  {
    id: 3,
    featured: false,
    num: "PROJECT 03",
    title: "Web Scraping System",
    description: "A Python-based web scraper that collects, cleans, and structures data from websites. Includes a full pipeline: extraction → preprocessing → storage — ready for downstream analysis and ML workflows.",
    stack: ["Python", "BeautifulSoup", "Pandas", "Jupyter"],
    github: "https://github.com/muskan-code-sketch/web-sraping"
  }
];

const certifications = [
  { id: 1, icon: "🏆", name: "Infosys Virtual Internship 6.0", by: "Infosys · Selected & Completed" },
  { id: 2, icon: "🤖", name: "19 AI & ML Courses", by: "Infosys Springboard" },
  { id: 3, icon: "🗣️", name: "Communication & Presentation Skills", by: "TCS iON" },
  { id: 4, icon: "🌐", name: "Web Development Course", by: "SimpliLearn" },
  { id: 5, icon: "📊", name: "Data Analysis & Predictive Modeling", by: "AI Price Optima · Infosys Project" },
  { id: 6, icon: "🎓", name: "B.Tech CSE — AI & ML", by: "Dronacharya College · CGPA 8.95" }
];

// In-memory contact messages store
const messages = [];

// ── ROUTES ────────────────────────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Muskan Portfolio API is running 🚀' });
});

// Profile
app.get('/api/profile', (req, res) => {
  res.json({ success: true, data: profile });
});

// Education
app.get('/api/education', (req, res) => {
  res.json({ success: true, data: education });
});

// Skills
app.get('/api/skills', (req, res) => {
  res.json({ success: true, data: { groups: skills, bars: skillBars } });
});

// Projects
app.get('/api/projects', (req, res) => {
  res.json({ success: true, data: projects });
});

// Single project
app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, data: project });
});

// Certifications
app.get('/api/certifications', (req, res) => {
  res.json({ success: true, data: certifications });
});

// Contact form — POST
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields (name, email, message) are required.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  const entry = {
    id: messages.length + 1,
    name,
    email,
    message,
    receivedAt: new Date().toISOString()
  };
  messages.push(entry);

  console.log(`📬 New message from ${name} <${email}>`);

  res.status(201).json({
    success: true,
    message: `Thanks ${name}! Your message has been received. Muskan will get back to you soon.`,
    data: { id: entry.id, receivedAt: entry.receivedAt }
  });
});

// Get all messages (admin)
app.get('/api/messages', (req, res) => {
  res.json({ success: true, count: messages.length, data: messages });
});

// Full portfolio data in one call
app.get('/api/portfolio', (req, res) => {
  res.json({
    success: true,
    data: { profile, education, skills, skillBars, projects, certifications }
  });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── START ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Muskan Portfolio API running at http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   GET  /api/health`);
  console.log(`   GET  /api/profile`);
  console.log(`   GET  /api/education`);
  console.log(`   GET  /api/skills`);
  console.log(`   GET  /api/projects`);
  console.log(`   GET  /api/projects/:id`);
  console.log(`   GET  /api/certifications`);
  console.log(`   POST /api/contact`);
  console.log(`   GET  /api/messages`);
  console.log(`   GET  /api/portfolio  (all data)\n`);
});
