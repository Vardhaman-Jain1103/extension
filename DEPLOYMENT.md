# ContextQA Extension Test Suite - Deployment Guide

## 🚀 Quick Start

The testing website has been created locally and committed to git. Follow these steps to push to GitHub and deploy.

---
##test##
## Step 1: Create GitHub Repository

### Option A: Using GitHub Web UI
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `contextqa-extension-tests`
3. Description: `Comprehensive testing suite for ContextQA Chrome extension v2.1.19`
4. Select `Public` (so it's accessible via GitHub Pages)
5. Do NOT initialize with README (we already have one)
6. Click "Create repository"

### Option B: Using GitHub CLI
```bash
gh repo create contextqa-extension-tests --public --source=. --remote=origin --push
```

---

## Step 2: Push to GitHub

After creating the repository on GitHub, add the remote and push:

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/contextqa-extension-tests.git

# Push to GitHub
git branch -M main
git push -u origin main
```

✅ Your code is now on GitHub!

---

## Step 3: Deploy to Vercel (Recommended)

### Setup Vercel Deployment:

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy to Vercel (from project directory)
cd contextqa-extension-tests
vercel --prod
```

You'll be prompted to:
1. Confirm project name
2. Confirm project path (`.` for current directory)
3. Command to build: `npm run build` ✓
4. Output directory: `dist` ✓

**Result:** Your site will be deployed to: `https://contextqa-extension-tests.vercel.app`

### Alternative: Automatic Deployment via GitHub Actions

If you want automatic deployments on push to main:

1. Go to Vercel dashboard: https://vercel.com
2. Connect your GitHub account
3. Import the `contextqa-extension-tests` repository
4. Vercel will auto-detect Vite settings
5. Click "Deploy"
6. Configure GitHub Actions secrets (see below)

#### Add GitHub Secrets:
1. Go to GitHub repo Settings → Secrets and variables → Actions
2. Add these secrets:
   - `VERCEL_TOKEN`: Get from Vercel Account Settings → Tokens
   - `VERCEL_ORG_ID`: Get from Vercel Project Settings
   - `VERCEL_PROJECT_ID`: Get from Vercel Project Settings

---

## Step 4: Alternative - GitHub Pages

If you prefer GitHub Pages instead of Vercel:

### Setup GitHub Pages:
1. Go to repository Settings → Pages
2. Under "Build and deployment":
   - Source: `GitHub Actions`
3. Create `.github/workflows/pages.yml`:

```yaml
name: GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then push this file to GitHub. Your site will be available at:
`https://YOUR_USERNAME.github.io/contextqa-extension-tests`

---

## ✅ Verification

After deployment, verify the site is working:

### Vercel:
```bash
vercel --prod
# Output will show: Deployed to https://contextqa-extension-tests.vercel.app
```

### GitHub Pages:
- Settings → Pages → Shows deployment status and URL
- Access at: `https://YOUR_USERNAME.github.io/contextqa-extension-tests`

---

## 🧪 Testing the Deployed Site

1. Visit the deployed URL
2. Install ContextQA extension (v2.1.19)
3. Navigate to a test category (e.g., "Keyboard Events")
4. Expand a test case
5. Start extension recording
6. Perform test steps
7. Stop recording
8. Click "Report Issue"
9. Fill in issue details
10. Issue appears in Issue Logger
11. Click "📥 Export JSON" to download findings

---

## 📋 Sharing the Site

Once deployed, share the URL with your team:

**Vercel Link:**
```
https://contextqa-extension-tests.vercel.app
```

**GitHub Repository:**
```
https://github.com/YOUR_USERNAME/contextqa-extension-tests
```

---

## 🔄 Updating After Deployment

### Make Changes Locally:
```bash
# Make edits to any test files
# Then commit and push
git add -A
git commit -m "Update: [description of changes]"
git push origin main
```

**Vercel/GitHub Pages will automatically redeploy!**

---

## 🐛 Troubleshooting

### "npm: command not found"
- Ensure Node.js is installed: `node --version`
- Download from https://nodejs.org

### "vercel: command not found"
```bash
npm install -g vercel
```

### Build fails
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### GitHub Pages shows 404
1. Check repository is public
2. Verify GitHub Actions workflow ran successfully
3. Settings → Pages shows correct branch/directory

### Vercel deployment stuck
1. Check build logs: `vercel logs`
2. Ensure `.gitignore` excludes `node_modules` and `dist`
3. Try redeploying: `vercel --prod`

---

## 📊 Site Analytics

### Track Testing Progress:
1. Issue Logger shows real-time count
2. Export JSON to analyze findings
3. GitHub Actions shows deployment history
4. Vercel dashboard shows traffic and performance

---

## 🔐 Keeping Secrets Safe

The deployed site doesn't expose any sensitive data:
- No backend API calls
- No credentials stored
- Issues stored only in browser (not sent anywhere)
- JSON export is local to your computer

---

## 📞 Support

If deployment issues arise:
1. Check GitHub Actions logs: Repo → Actions tab
2. Check Vercel deployment logs: `vercel logs`
3. Verify all files committed: `git status`
4. Test locally first: `npm run dev`

---

## ✨ Next Steps After Deployment

1. **Share the link** with your team
2. **Schedule testing sessions** (e.g., 2-3 hours per week)
3. **Export findings** weekly
4. **Create Linear tickets** for each NEW issue found
5. **Track progress** against CON-6578
6. **Update README** with any new test cases discovered

---

## 🎯 Success Criteria

✅ Website deployed and accessible
✅ ContextQA extension works on all tests
✅ Issues can be logged and exported
✅ GitHub repo has clean commit history
✅ Automatic deployments working (if using GitHub Actions)

**Happy Testing! 🚀**
