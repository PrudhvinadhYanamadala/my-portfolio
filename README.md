# Developer Portfolio

A modern, responsive developer portfolio website built with HTML, CSS, and JavaScript.

## Features

- 🌙 Dark theme design
- 📱 Fully responsive (mobile-friendly)
- 🎨 Modern gradient aesthetics
- ⚡ Smooth animations and transitions
- 🔧 Easy to customize
- 📧 Contact form
- 🔗 Social media links
- ♿ Semantic HTML structure

## Sections

1. **Navigation** - Fixed header with smooth scrolling
2. **Hero Section** - Profile picture, headline, and call-to-action buttons
3. **About** - Brief bio and professional summary
4. **Projects** - Showcase of your work with tags
5. **Skills** - Organized skill categories
6. **Contact** - Contact form and social links
7. **Footer** - Copyright information

## How to Use

### 1. Setup Your Profile Picture
- Add your profile picture to `assets/images/` folder
- Name it `profile.jpg`
- The recommended size is 150x150 pixels

### 2. Customize Content
Edit `index.html` to update:
- Your name and headline in the hero section
- About section content
- Project details (title, description, technologies)
- Skills lists
- Social media links
- Contact information
- Footer with your name

### 3. Customize Colors (Optional)
Open `styles.css` and edit the CSS variables in the `:root` section:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --dark-bg: #0f172a;
    /* etc. */
}
```

### 4. Deploy
- Push to GitHub
- Deploy using GitHub Pages, Vercel, Netlify, or any hosting service

## File Structure

```
my-portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/
    └── images/
        └── profile.jpg # Your profile picture
```

## Customization Tips

### Adding More Projects
Copy the project card in the projects section and update with your project details.

### Adding More Skills
Add new `<div class="skill-category">` blocks in the skills section.

### Changing the Color Scheme
Modify the CSS variables to match your brand colors.

### Adding External Links
Update the social links in the contact section with your actual profiles.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Free to use and customize for your personal portfolio.

## Questions?

Feel free to customize this template to make it your own!
