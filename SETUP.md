# ✨ Setup Instructions - ContextQA Extension Test Suite

Your test suite is **ready to use**! Follow these steps:

---

## 🚀 Option 1: Run Locally (5 minutes)

Perfect for immediate testing without needing GitHub/Vercel.

### Step 1: Install dependencies
```bash
npm install
```

### Step 2: Start local server
```bash
npm run dev
```

### Step 3: Visit the site
Open your browser: **http://localhost:5173**

### Step 4: Start testing!
1. Install ContextQA extension (v2.1.19)
2. Click on a test category (e.g., "Keyboard Events")
3. Expand a test case
4. Start extension recording
5. Perform the test steps
6. Report issues found

✅ **Done! You can start testing immediately.**

---

## 📤 Option 2: Push to GitHub + Deploy (10 minutes)

Perfect for sharing with your team and automatic deployments.

### Step 1: Create GitHub repo
Go to [github.com/new](https://github.com/new):
- Name: `contextqa-extension-tests`
- Description: `ContextQA Chrome extension test suite`
- Select **Public**
- Skip README (we have one)
- Click **Create repository**

### Step 2: Push code to GitHub
```bash
# In your terminal, in the contextqa-extension-tests directory:
git remote add origin https://github.com/YOUR_USERNAME/contextqa-extension-tests.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

✅ **Code is now on GitHub!**

### Step 3: Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI globally (one time)
npm install -g vercel

# Deploy your site
vercel --prod
```

Follow the prompts. Your site will be live at:
**https://contextqa-extension-tests.vercel.app**

✅ **Site is now live and shareable!**

---

## 🎯 What You Have

### 48 Test Cases Across 8 Categories:
- ⌨️ **Keyboard Events** - Enter, Tab, Arrow keys, Escape, Ctrl combinations
- 🏷️ **Elements & Locators** - Icon buttons, sortable lists, missing labels
- 🌳 **DOM Structure** - Shadow DOM, iFrames, Web Components
- 🖱️ **Interactions** - Drag/drop, hover menus, right-click, scroll
- 📝 **Forms & Inputs** - Long text, masked inputs, validation, file upload
- ⚡ **Dynamic Content** - React re-rendering, async data, real-time updates
- 🎯 **Special Cases** - Modals, tabs, tooltips, expandables
- ♿ **Accessibility** - ARIA labels, semantic HTML, roles

### Interactive Issue Logger:
- 📝 Log discovered gaps
- 🏷️ Tag severity (Urgent/High/Medium/Low)
- 📥 Export as JSON
- 🔗 Link to existing issues

---

## 📋 Testing Workflow

### For Each Test:
1. **Expand** the test case
2. **Read** the description and steps
3. **Start** extension recording
4. **Perform** the test steps
5. **Stop** recording
6. **Check** what was captured (label, locator, metadata)
7. **Click** "Report Issue" if gap found
8. **Fill** in issue details
9. **Review** in Issue Logger panel
10. **Export** JSON when done

### Expected vs Actual:
- ✅ **Expected**: What SHOULD be recorded
- ❌ **Actual**: What WAS recorded
- 📌 **Gap**: The difference between them

---

## 💾 Exporting Findings

After logging issues:

### Download JSON:
1. Click **📥 Export JSON** button
2. File saves as `contextqa-issues-YYYY-MM-DD.json`
3. Use JSON to create Linear tickets

### Create Linear Ticket Template:
```
Title: [Extension] [Category] - [Brief Description]

Description:
Tested on: [Website or test category]
Severity: [Urgent/High/Medium/Low]

Steps to Reproduce:
1. [Step 1]
2. [Step 2]

Expected Behavior:
[What should happen]

Actual Behavior:
[What actually happened]

Linked Issue: [CON-XXXX if exists, or NEW]
```

---

## 🎓 Key Testing Principles

### Before Each Test:
- ✅ Refresh page (clean state)
- ✅ Enable extension recording
- ✅ Ensure extension is freshly installed

### During Testing:
- ✅ Follow steps exactly as described
- ✅ Document what you observe
- ✅ Note specific gaps (not just "doesn't work")
- ✅ Link to existing issues when applicable

### After Testing:
- ✅ Stop recording immediately
- ✅ Check extension's recorded steps
- ✅ Compare expected vs actual
- ✅ Report issues with details
- ✅ Export JSON regularly

---

## 📊 Expected Results

### Week 1:
- Discover 15-20 gaps (mostly existing CON-6578 issues)
- Confirm extension's known limitations
- Test keyboard, elements, and DOM categories

### Week 2:
- Discover 10-15 NEW gaps not in CON-6578
- Test interactions, forms, and dynamic content
- Identify patterns across categories

### Week 3+:
- 25-35 total gaps documented
- Comprehensive report ready
- Prioritized issue list by severity

---

## 🔗 Important Links

| Resource | URL |
|----------|-----|
| **Local Testing** | http://localhost:5173 |
| **Vercel Deploy** | https://contextqa-extension-tests.vercel.app |
| **GitHub Repo** | https://github.com/YOUR_USERNAME/contextqa-extension-tests |
| **GAP Analysis** | (see artifact in earlier message) |
| **CON-6578** | https://linear.app/contextqa/issue/CON-6578 |
| **the-internet.herokuapp.com** | https://the-internet.herokuapp.com |

---

## ✅ Checklist

Before you start testing:

- [ ] ContextQA extension v2.1.19 installed
- [ ] Site running locally OR deployed to Vercel
- [ ] Can see all 8 test categories
- [ ] Can expand a test case
- [ ] Can click "Report Issue" button
- [ ] Can export JSON

---

## 🆘 Need Help?

### Common Issues:

**"Can't install dependencies"**
```bash
# Clear and try again
rm -rf node_modules package-lock.json
npm install
```

**"Port 5173 already in use"**
```bash
# Try different port
npm run dev -- --port 5174
```

**"Extension not capturing steps"**
- Refresh page (Ctrl+R)
- Restart recording
- Ensure extension is enabled
- Check extension background process

**"Can't connect to GitHub"**
- Verify git config: `git config --global user.email`
- Use SSH instead: `git remote set-url origin git@github.com:USERNAME/contextqa-extension-tests.git`

---

## 🎉 You're All Set!

Your comprehensive testing suite is ready. 

**Next Step:** Choose Option 1 (Local) or Option 2 (GitHub + Vercel) above and start testing!

---

**Happy Testing! 🚀**

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)
For testing methodology, see [README.md](./README.md)
