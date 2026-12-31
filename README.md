# Professional Portfolio

A modern, clean, and responsive portfolio website built with React and Vite. Designed to showcase technical skills in frontend development (React) and backend development (Node.js, MySQL).

## 🎨 Features

- **Modern Design**: Clean, professional aesthetic with gradient accents
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Multiple Sections**:
  - Hero section with compelling introduction
  - About Me with highlights and statistics
  - Skills with progress indicators
  - Featured Projects with live links and GitHub
  - Work Experience timeline
  - Contact form with social links
  - Footer with navigation
- **Smooth Animations**: Fade-in effects and scroll interactions
- **Accessibility**: Semantic HTML and ARIA labels
- **Performance**: Optimized images and fast loading times
- **SEO Friendly**: Meta tags and semantic structure

## 🚀 Technology Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 5.0
- **Icons**: React Icons
- **Styling**: Pure CSS with CSS variables
- **Responsive Design**: CSS Grid and Flexbox

## 📋 Project Structure

```
Portfolio/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx & Navigation.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── About.jsx & About.css
│   │   ├── Skills.jsx & Skills.css
│   │   ├── Projects.jsx & Projects.css
│   │   ├── Journey.jsx & Journey.css
│   │   ├── Contact.jsx & Contact.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css (Global styles)
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🎯 Color Palette

- **Primary**: `#1a1a2e` - Dark navy background
- **Secondary**: `#16213e` - Deep blue accent
- **Accent**: `#0f3460` - Professional blue
- **Highlight**: `#e94560` - Red/Pink accent
- **Success**: `#16a34a` - Green for achievements
- **Light**: `#f8f9fa` - Off-white background

## 🏃 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the Portfolio directory:
```bash
cd c:\VsCodex\Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 🔧 Customization

### Update Personal Information

1. **Hero Section**: Edit [Hero.jsx](src/components/Hero.jsx)
   - Change title, subtitle, and description
   - Update social media links

2. **About Section**: Edit [About.jsx](src/components/About.jsx)
   - Modify introduction and highlights
   - Update statistics

3. **Skills Section**: Edit [Skills.jsx](src/components/Skills.jsx)
   - Add/remove skill categories
   - Update skill levels

4. **Projects Section**: Edit [Projects.jsx](src/components/Projects.jsx)
   - Add your projects with images and descriptions
   - Update project links and GitHub URLs

5. **JOurney Section**: Edit [JOurney.jsx](src/components/Experience.jsx)
   - Add your JOurney
   - Update it

6. **Contact Section**: Edit [Contact.jsx](src/components/Contact.jsx)
   - Update contact information
   - Configure form submission
   - Add social media links

### Modify Color Scheme

Edit the CSS variables in [index.css](src/index.css):
```css
:root {
  --primary: #1a1a2e;
  --secondary: #16213e;
  --accent: #0f3460;
  --highlight: #e94560;
  --success: #16a34a;
  /* ...more variables */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎬 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if eslint configured)
npm run lint
```

## 📦 Build & Deployment

Build the project for production:
```bash
npm run build
```

This creates an optimized `dist` folder ready for deployment.

### Deployment Options

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Push to GitHub and enable Pages
- **Traditional Hosting**: Upload `dist` folder contents via FTP

## 🎨 Design Highlights

- **Navigation**: Fixed header with smooth scroll navigation
- **Hero Section**: Full-height with gradient background and floating animation
- **Cards**: Hover effects with lift animation
- **Forms**: Modern inputs with focus states
- **Timeline**: Visual work experience timeline
- **Progress Bars**: Animated skill progress indicators
- **Social Links**: Icon buttons with hover effects

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 🚀 Performance Tips

1. **Image Optimization**: Use optimized image formats
2. **Code Splitting**: Vite handles automatic code splitting
3. **Lazy Loading**: Images load efficiently
4. **CSS Variables**: Efficient styling system
5. **Minimal Dependencies**: Lightweight project

## 🤝 Contributing

Feel free to fork, modify, and use this template for your own portfolio!

## 📄 License

This project is open source and available for personal and commercial use.

## 💡 Tips for Best Results

1. Replace placeholder images with your actual project screenshots
2. Update all content with your real information
3. Customize the color scheme to match your brand
4. Test on multiple devices before deploying
5. Add actual project links and GitHub repositories
6. Implement proper form submission handling
7. Add Google Analytics or similar tracking
8. Set up a custom domain for professionalism

## 📞 Support

For issues or questions, refer to the component documentation or React/Vite official docs.

---

## GitHub Repository

**Repository:** https://github.com/XianP25/Portfolio

**Live Website:** https://xianp25.github.io/Portfolio/

**Main Branch:** `main`

### Push Changes to GitHub

Open your VS Code terminal and run:

```bash
git add .
git commit -m "Update Portfolio"
git push origin main
```

### Configure Git Remote

```bash
git remote set-url origin https://github.com/XianP25/Portfolio.git
git remote -v
```

### Fix GitHub Email Privacy Error (GH007)

If GitHub rejects your push because of email privacy restrictions:

1. Visit https://github.com/settings/emails
2. Copy your GitHub noreply email.
3. Configure Git:

```bash
git config user.name "XianP25"
git config user.email "YOUR_GITHUB_NOREPLY_EMAIL"
```

Replace the placeholder with your actual noreply email.

If only your latest unpublished commit has the incorrect email:

```bash
git commit --amend --reset-author --no-edit
git push origin main
```

If GH007 continues, check earlier commits:

```bash
git log main --format="%h %an <%ae> | %cn <%ce>"
```

Earlier commits may also need their author and committer email addresses corrected.

---

## GitHub Pages Deployment

This portfolio uses GitHub Actions for automatic deployment.

### Vite Configuration

The `vite.config.js` file contains:

```javascript
base: "/Portfolio/",
```

This ensures that Vite generates the correct asset paths for GitHub Pages.

### GitHub Actions Workflow

Create the following file:

`.github/workflows/deploy.yml`

Add:

```yaml
name: Deploy Portfolio

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest

    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build website
        run: npm run build
        env:
          VITE_EMAILJS_SERVICE_ID: ${{ secrets.VITE_EMAILJS_SERVICE_ID }}
          VITE_EMAILJS_TEMPLATE_ID: ${{ secrets.VITE_EMAILJS_TEMPLATE_ID }}
          VITE_EMAILJS_SERVICE_TEMPLATE_ID: ${{ secrets.VITE_EMAILJS_SERVICE_TEMPLATE_ID }}
          VITE_EMAILJS_PUBLIC_KEY: ${{ secrets.VITE_EMAILJS_PUBLIC_KEY }}

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload website
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy website
        id: deployment
        uses: actions/deploy-pages@v4
```

### Enable GitHub Pages

1. Open https://github.com/XianP25/Portfolio
2. Navigate to **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Open the **Actions** tab.
5. Verify that deployment completes successfully.

### Public Website

After successful deployment, the portfolio is available at:

https://xianp25.github.io/Portfolio/

Every successful push to the `main` branch automatically triggers deployment.

---

## EmailJS Configuration

The portfolio uses EmailJS to handle contact form submissions.

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_SERVICE_TEMPLATE_ID=your_service_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the placeholders with your EmailJS values.

### GitHub Actions Secrets

Navigate to:

**GitHub → Repository → Settings → Secrets and variables → Actions**

Create these repository secrets:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_SERVICE_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

These values are supplied to the application during the production build.

**Security Note:** Never commit private credentials or passwords. Vite exposes `VITE_` variables in the browser bundle, so only use values intended for client-side access.

---

## Production Build

To generate the production version:

```bash
npm run build
```

Vite generates a `dist` directory containing the optimized website.

To preview the production build:

```bash
npm run preview
```

---

## Deployment Troubleshooting

### Repository Not Found

Verify that your repository exists and your remote URL is correct:

```bash
git remote -v
```

### GH007 Email Privacy Error

Check your Git author and committer email addresses.

Use your GitHub noreply email and correct any affected unpublished commits.

### GitHub Pages 404 Error

Check:

- Repository name is `Portfolio`.
- Vite base path is `/Portfolio/`.
- GitHub Pages source is set to GitHub Actions.
- Deployment workflow completed successfully.

### npm ci Error

Ensure that `package-lock.json` exists and matches `package.json`.

### EmailJS Contact Form Not Working

Verify:

- EmailJS service ID
- EmailJS template IDs
- EmailJS public key
- GitHub Actions environment variables
- EmailJS dashboard configuration

---

## Deployment Checklist

- [ ] GitHub repository created
- [ ] Git remote configured
- [ ] Email privacy error resolved
- [ ] Latest changes pushed to `main`
- [ ] Vite base path configured
- [ ] GitHub Actions workflow created
- [ ] EmailJS environment variables configured
- [ ] Production build successful
- [ ] GitHub Pages enabled
- [ ] Deployment successful
- [ ] Public portfolio accessible

---

**Built with React & Vite**

**Developed by XianP25**

**Portfolio:** https://xianp25.github.io/Portfolio/

**Built with React & Vite** ⚡
