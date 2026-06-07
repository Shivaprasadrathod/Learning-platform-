# 🚀 Deployment Guide

Deploy the Java Fullstack Roadmap website to production using these platforms.

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Prerequisites
- GitHub account
- Vercel account (free at [vercel.com](https://vercel.com))

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Java roadmap site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/java-fullstack-roadmap.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Configure:
     - **Framework**: Vite
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Click **Deploy**

3. **Done!** Your site is live at `https://your-project.vercel.app`

---

## Option 2: Deploy to Netlify

### Steps

1. **Connect GitHub to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click **New site from Git**
   - Authorize GitHub, select your repository

2. **Configure Build**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - Click **Deploy**

3. **Live** at `https://your-site.netlify.app`

---

## Option 3: Deploy to GitHub Pages

### Steps

1. **Update vite.config.js** to add base URL:
   ```js
   export default defineConfig({
     base: '/java-fullstack-roadmap/', // Replace with your repo name
     plugins: [react()],
   })
   ```

2. **Create GitHub Actions workflow** (`.github/workflows/deploy.yml`):
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **Push to GitHub** and site deploys automatically

---

## Option 4: Docker & Cloud Deploy

### Docker Setup

1. **Create Dockerfile**:
   ```dockerfile
   # Build stage
   FROM node:18 AS build
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build

   # Serve stage
   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Build & Run Locally**:
   ```bash
   docker build -t java-roadmap .
   docker run -p 80:80 java-roadmap
   ```

3. **Deploy to Cloud**:
   - **Render.com**: Push to GitHub → Connect → Auto-deploy
   - **Railway.app**: Similar free-tier process
   - **AWS EC2**: SSH + Docker pull + run
   - **Azure Container Instances**: Push to registry + deploy

---

## Environment Variables

Create `.env.local`:
```
VITE_API_URL=https://your-api.com (if needed)
```

---

## Performance Optimization

### Pre-deploy checklist:
- ✅ `npm run build` succeeds
- ✅ `npm run preview` works locally
- ✅ All links functional
- ✅ Responsive design on mobile
- ✅ Markdown file downloads correctly
- ✅ All 7 tabs load without errors

### Check site performance:
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Pageinsights](https://pagespeed.web.dev)

---

## Keep Site Updated

1. Make changes locally
2. Test: `npm run dev`
3. Commit: `git add . && git commit -m "Update roadmap"`
4. Push: `git push origin main`
5. **Auto-deploys** on Vercel/Netlify/GitHub Pages ✨

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Check `npm install`, ensure `package.json` correct |
| 404 errors | Check `vite.config.js` base URL, file paths |
| Styles not loading | Check `src/styles.css` import in `main.jsx` |
| Roadmap.md not found | Place in `public/roadmap.md` |
| Port 3000 in use | Change in `vite.config.js` server.port |

---

**Your site is now live!** Share the link with aspiring developers. 🎉
