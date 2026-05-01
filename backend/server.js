const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// CORS Configuration for production
const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests from:
        const allowedOrigins = [
            'http://localhost:3000',
            'http://localhost:5000',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:5000',
            // Add your production URLs here:
            // 'https://your-vercel-url.vercel.app',
            // 'https://yourdomain.com',
        ];

        // In development, allow all origins
        if (NODE_ENV === 'development') {
            callback(null, true);
        } else if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
    if (NODE_ENV === 'development') {
        console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    }
    next();
});

// Data directory
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

// ==================== ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is running!' });
});

// Get all projects
app.get('/api/projects', (req, res) => {
    try {
        const projectsFile = path.join(dataDir, 'projects.json');
        if (fs.existsSync(projectsFile)) {
            const projects = JSON.parse(fs.readFileSync(projectsFile, 'utf8'));
            res.json(projects);
        } else {
            // Return default projects if file doesn't exist
            const defaultProjects = [
                {
                    id: 1,
                    title: "E-Commerce Platform",
                    description: "A modern JavaScript-based e-commerce application with dynamic product management and interactive user interface.",
                    technologies: ["JavaScript", "HTML", "CSS"],
                    github: "https://github.com/PrudhvinadhYanamadala/ecommerce",
                    link: "#"
                },
                {
                    id: 2,
                    title: "E-Commerce Website",
                    description: "A fully functional e-commerce website showcasing product listings, shopping cart functionality, and responsive design for all devices.",
                    technologies: ["HTML", "CSS", "JavaScript"],
                    github: "https://github.com/PrudhvinadhYanamadala/E-Commerce-website",
                    link: "#"
                },
                {
                    id: 3,
                    title: "Front-End Final Project",
                    description: "A comprehensive front-end project demonstrating HTML semantics, CSS styling, and interactive features developed as a final assessment.",
                    technologies: ["HTML5", "CSS3", "JavaScript"],
                    github: "https://github.com/PrudhvinadhYanamadala/Front-End-Final-Project",
                    link: "#"
                }
            ];
            res.json(defaultProjects);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
});

// Get single project by ID
app.get('/api/projects/:id', (req, res) => {
    try {
        const projectsFile = path.join(dataDir, 'projects.json');
        if (fs.existsSync(projectsFile)) {
            const projects = JSON.parse(fs.readFileSync(projectsFile, 'utf8'));
            const project = projects.find(p => p.id === parseInt(req.params.id));
            if (project) {
                res.json(project);
            } else {
                res.status(404).json({ error: 'Project not found' });
            }
        } else {
            res.status(404).json({ error: 'Projects not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch project' });
    }
});

// Add new project
app.post('/api/projects', (req, res) => {
    try {
        const { title, description, technologies, github, link } = req.body;

        if (!title || !description) {
            return res.status(400).json({ error: 'Title and description are required' });
        }

        const projectsFile = path.join(dataDir, 'projects.json');
        let projects = [];

        if (fs.existsSync(projectsFile)) {
            projects = JSON.parse(fs.readFileSync(projectsFile, 'utf8'));
        }

        const newProject = {
            id: projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1,
            title,
            description,
            technologies: technologies || [],
            github: github || '',
            link: link || '#'
        };

        projects.push(newProject);
        fs.writeFileSync(projectsFile, JSON.stringify(projects, null, 2));

        res.status(201).json(newProject);
    } catch (error) {
        res.status(500).json({ error: 'Failed to add project' });
    }
});

// Submit contact form
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Save contact message
        const contactsFile = path.join(dataDir, 'contacts.json');
        let contacts = [];

        if (fs.existsSync(contactsFile)) {
            contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
        }

        const newContact = {
            id: contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1,
            name,
            email,
            message,
            timestamp: new Date().toISOString()
        };

        contacts.push(newContact);
        fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

        // Send response
        res.status(201).json({
            success: true,
            message: 'Your message has been received! I will get back to you soon.'
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to submit contact form' });
    }
});

// Get all contacts (admin only - for checking messages)
app.get('/api/contacts', (req, res) => {
    try {
        const contactsFile = path.join(dataDir, 'contacts.json');
        if (fs.existsSync(contactsFile)) {
            const contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
            res.json(contacts);
        } else {
            res.json([]);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch contacts' });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║   🚀 Portfolio Backend Started!        ║
║   Environment: ${NODE_ENV === 'production' ? 'PRODUCTION' : 'DEVELOPMENT'}                  ║
║   Port: ${PORT}                            ║
║   CORS: ${NODE_ENV === 'development' ? 'All Origins' : 'Restricted'}            ║
╚════════════════════════════════════════╝
    `);
    console.log('📝 API Endpoints:');
    console.log('   POST   /api/contact      - Submit contact form');
    console.log('   GET    /api/projects     - Get all projects');
    console.log('   POST   /api/projects     - Add new project');
    console.log('   GET    /api/contacts     - View all messages');
    console.log('   GET    /api/health       - Health check');
});

