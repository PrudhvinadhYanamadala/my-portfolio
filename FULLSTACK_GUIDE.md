# Full-Stack Developer Portfolio

A modern, responsive developer portfolio with a Node.js/Express backend and interactive frontend.

## 📁 Project Structure

```
my-portfolio/
├── index.html              # Main frontend HTML
├── styles.css              # Frontend styling
├── script.js               # Frontend JavaScript
├── README.md               # Frontend guide
├── assets/
│   └── images/
│       └── profile.jpg     # Your profile picture
│
└── backend/                # Node.js + Express backend
    ├── server.js           # Backend API server
    ├── package.json        # Backend dependencies
    ├── .env.example        # Environment template
    ├── README.md           # Backend guide
    └── data/               # Data storage (JSON files)
        ├── contacts.json   # Contact form messages
        └── projects.json   # Projects data
```

## 🚀 Quick Start

### 1. Frontend Only (No Backend)

If you just want to view the portfolio without the backend:

```bash
# Simply open index.html in your browser
open index.html
```

### 2. Full-Stack (Frontend + Backend)

#### Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on `http://localhost:5000`

#### Setup Frontend

Open a new terminal and:

```bash
# Open the portfolio in your browser
open index.html
```

The portfolio will communicate with the backend at `http://localhost:5000/api`

## ✨ Features

### Frontend
- ✅ Modern dark theme design
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation
- ✅ Hero section with profile picture
- ✅ About section
- ✅ Featured projects showcase
- ✅ Skills section
- ✅ Contact form (connects to backend)
- ✅ Social media links
- ✅ Footer

### Backend
- ✅ Contact form API (`POST /api/contact`)
- ✅ Projects management API (`GET/POST /api/projects`)
- ✅ JSON file-based storage
- ✅ Input validation & error handling
- ✅ CORS enabled for frontend communication
- ✅ Development ready with nodemon

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```

### Contact Form
```
POST /api/contact
Body: { name, email, message }
Response: { success, message }
```

### Projects
```
GET /api/projects           # Get all projects
POST /api/projects          # Add new project
GET /api/projects/:id       # Get single project
```

### Messages
```
GET /api/contacts           # Get all contact messages
```

## 🛠️ Development

### Development Mode (Auto-Reload)

```bash
cd backend
npm install -D nodemon
npm run dev
```

### Testing Backend

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test contact form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Your Name",
    "email": "your@email.com",
    "message": "Hello!"
  }'
```

## 📋 Customization

### Update Your Information

**Frontend:**
1. Edit `index.html` to change:
   - Your name and headline
   - About section content
   - Social media links
   - Footer

2. Add your profile picture:
   - Place image in `assets/images/`
   - Update image reference in HTML if needed

**Backend:**
1. Edit `backend/data/projects.json` to manage projects
2. Submitted contact messages appear in `backend/data/contacts.json`

### Change Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main color */
    --secondary-color: #8b5cf6;    /* Secondary */
    --dark-bg: #0f172a;            /* Dark background */
    /* ... more variables ... */
}
```

## 🚀 Deployment

### Frontend
- **GitHub Pages**: Push to GitHub, enable Pages in settings
- **Vercel/Netlify**: Connect your GitHub repo and deploy
- **AWS S3 + CloudFront**: Static hosting

### Backend
Deploy to one of these platforms:

- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo
- **Render**: Connect and deploy
- **AWS EC2/Lambda**: Traditional hosting
- **DigitalOcean**: VPS deployment

### Environment Variables

For production, create `.env`:

```
PORT=5000
NODE_ENV=production
```

## 📚 Next Steps

### Phase 2 Improvements
- [ ] Integrate MongoDB for persistent database
- [ ] Add email notifications for contact form
- [ ] Upload profile picture via API
- [ ] Admin dashboard to manage projects
- [ ] Authentication system

### Phase 3 Advanced
- [ ] Add blog section with posts
- [ ] Search functionality
- [ ] Dark/light theme toggle
- [ ] Analytics integration
- [ ] Performance optimization

## 🤝 Contributing

Feel free to modify and improve this portfolio template!

## 📧 Contact

For any questions, use the contact form on the portfolio or email directly.

## 📄 License

This project is open source and available under the MIT License.

---

## ⚡ Quick Commands

```bash
# Start backend
cd backend && npm start

# Development mode (with auto-reload)
cd backend && npm run dev

# Open frontend in browser
open ../index.html

# Check backend health
curl http://localhost:5000/api/health
```

---

Built with ❤️ by Prudhvinadh Yanamadala
