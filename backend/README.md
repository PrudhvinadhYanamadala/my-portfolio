# Portfolio Backend API

Node.js + Express backend for the portfolio website.

## Features

- 📧 Contact form submission API
- 📦 Projects management API
- 📝 File-based storage (JSON)
- ✅ Input validation
- 🔒 CORS enabled for frontend communication
- 🛠️ Easy to upgrade to MongoDB later

## Installation

### Prerequisites
- Node.js (v14+)
- npm

### Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
```
Returns the status of the backend.

### Projects

**Get all projects:**
```
GET /api/projects
```

**Get single project:**
```
GET /api/projects/:id
```

**Add new project:**
```
POST /api/projects
Content-Type: application/json

{
  "title": "Project Name",
  "description": "Project description",
  "technologies": ["Tech1", "Tech2"],
  "github": "https://github.com/...",
  "link": "https://..."
}
```

### Contact

**Submit contact form:**
```
POST /api/contact
Content-Type: application/json

{
  "name": "Your Name",
  "email": "your@email.com",
  "message": "Your message"
}
```

**Get all contacts (for viewing messages):**
```
GET /api/contacts
```

## File Structure

```
backend/
├── server.js           # Main server file
├── package.json        # Dependencies
├── .env.example        # Environment variables template
├── data/               # Data storage (auto-created)
│   ├── contacts.json   # Stored contact messages
│   └── projects.json   # Stored projects
└── README.md
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```
PORT=5000
NODE_ENV=development
```

## Data Storage

Currently using JSON file-based storage in the `data/` folder:
- `contacts.json` - Stores contact form submissions
- `projects.json` - Stores project information

To upgrade to MongoDB:
1. Install mongoose package
2. Replace file operations with MongoDB queries
3. Update connection string in .env

## CORS Configuration

The API accepts requests from:
- `http://localhost:3000` (development frontend)
- Any origin (can be restricted later)

## Testing with curl

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

Submit a contact message:
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Your Name",
    "email": "your@email.com",
    "message": "Hello!"
  }'
```

Get all projects:
```bash
curl http://localhost:5000/api/projects
```

## Deployment

Ready to deploy to platforms like:
- Heroku
- Railway
- Vercel
- AWS
- DigitalOcean

Simply push to Git and deploy!

## Next Steps

- [ ] Integrate MongoDB for persistent storage
- [ ] Add email notification for contact form
- [ ] Add authentication for admin panel
- [ ] Add image uploads
- [ ] Add rate limiting
- [ ] Add logging

## License

MIT
