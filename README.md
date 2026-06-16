# Apex Selection Commission (ASC) Portal

A premium, modern, and fully interactive career, recruitment, and candidate training portal. Inspired by the structures of national selection commission websites, this project elevates the user experience through elegant glassmorphic components, fluid transitions, and a built-in training academy.

## Key Features

- **Public Portal**: Includes a dynamic Hero carousel, live notifications notice board (with mock document downloads), quick-link tiles, and recruitment calendars.
- **Preparatory Academy**: Offers courses, orientation video lectures (complete with interactive mock players and waveform visualizers), and strategy articles (complete with mock print and share functions).
- **Candidate Dashboard**: Accessible via the candidate Sign In portal, featuring editable user credentials, green results & admit card status banners, and a visual progress tracker for submitted applications.
- **Responsive Layout**: Designed for optimal viewing on desktop, tablet, and mobile screens.
- **Dark Mode Toggle**: Integrated theme engine switching variables seamlessly.

---

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### 3. Generate Build Bundle
To build the application for production:
```bash
npm run build
```
This compiles the application and outputs optimized static assets directly into the `/dist` directory.

---

## Production Deployment Guides

### Option 1: Netlify (Drag & Drop or CLI)
1. **Drag & Drop**: Build the project using `npm run build`. Drag the newly created `dist/` folder and drop it into the [Netlify App Upload Portal](https://app.netlify.com/drop).
2. **Git Integration**: Push this project to GitHub/GitLab, connect it to Netlify, and set:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`

### Option 2: Vercel (CLI or GitHub Link)
1. **CLI Deployment**:
   - Install Vercel globally: `npm install -g vercel`
   - Run `vercel` in the project root directory and follow the prompts.
2. **Vercel Dashboard**: Import your repository directly on the Vercel dashboard. It will automatically detect Vite and configure the build command (`npm run build`) and output directory (`dist`).

### Option 3: GitHub Pages
If deploying to GitHub Pages as a project repository (e.g. `https://<username>.github.io/<repo-name>/`), configure your base path:
1. Open `vite.config.js` and add:
   ```javascript
   export default defineConfig({
     base: '/<repo-name>/',
     plugins: [react()],
   })
   ```
2. Build the project: `npm run build`
3. Deploy the contents of the `dist/` directory to your repository's `gh-pages` branch.
