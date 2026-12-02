# ContextQA Extension Test Suite

Comprehensive testing website to discover and log gaps in the ContextQA Chrome extension (v2.1.19).

## 🎯 Purpose

This website provides a systematic way to test the ContextQA extension against various web patterns and interactions, allowing you to:

- Test 8 categories of functionality
- Discover new extension gaps not yet documented
- Log issues with metadata
- Export findings as JSON
- Compare against existing CON-6578 sub-issues

## 📋 Test Categories

1. **⌨️ Keyboard Events** (6 tests)
   - Enter key, Tab navigation, Arrow keys, Modifier combos, Escape key

2. **🏷️ Elements & Locators** (6 tests)
   - Icon-only buttons, Sortable lists, Empty labels, Toolbar buttons, Tree navigation, Dynamic elements

3. **🌳 DOM Structure** (6 tests)
   - Shadow DOM, iFrames, Web Components, Slots, New tabs

4. **🖱️ Interactions** (6 tests)
   - Drag & drop, Hover menus, Right-click, Scroll events, Double-click, Focus/blur

5. **📝 Forms & Inputs** (6 tests)
   - Long text, Masked inputs, Validation, Dropdowns, Checkboxes, File upload

6. **⚡ Dynamic Content** (6 tests)
   - React re-rendering, Dynamic elements, Async data, Infinite scroll, Lazy loading, Real-time updates

7. **🎯 Special Cases** (6 tests)
   - Modals, Expandables, Tabs, Tooltips, Sticky headers

8. **♿ Accessibility** (6 tests)
   - ARIA labels, Label associations, ARIA roles, Live regions, Semantic HTML

**Total: 48 test cases**

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### 3. Install ContextQA Extension
- Download/install the ContextQA extension (v2.1.19)
- Ensure it's enabled in Chrome

### 4. Test Workflow
1. Navigate to a test category (e.g., "Keyboard Events")
2. Read the test description and steps
3. Click the test to expand it
4. Start the extension recording
5. Perform the test steps
6. Stop recording
7. Check what was captured in the extension
8. If a gap is found, click "Report Issue" button
9. Fill in the issue details
10. Issue will appear in the Issue Logger panel (right side)

### 5. Export Findings
- Click "📥 Export JSON" to download all logged issues
- Use this JSON to create Linear tickets

## 🧪 Testing Tips

### For Each Test:
1. **Clear the extension state** before each test (refresh page, restart recording)
2. **Document what was recorded** vs what was expected
3. **Note specific gaps** (e.g., "Label shows '★' instead of 'Favorite'")
4. **Link to existing issues** when applicable (e.g., CON-6894)

### Expected vs Actual:
- **Expected**: What SHOULD be recorded (readable label, correct element, etc.)
- **Actual**: What WAS recorded (unicode glyph, wrong element, coordinates, etc.)

### Issue Severity:
- **Urgent**: Blocks core functionality (keyboard events, element capture)
- **High**: Affects many workflows (new tabs, drag/drop)
- **Medium**: Affects specific scenarios (special keys, long text)
- **Low**: Edge cases, niche patterns

## 📊 Sample Findings

### Existing Issues (from CON-6578):
```json
{
  "title": "Icon buttons show unicode glyphs instead of aria-labels",
  "description": "Clicked ★ button with aria-label='Favorite'. Extension recorded '★' instead of 'Favorite'",
  "severity": "High",
  "linkedIssue": "CON-6894"
}
```

### New Issues:
```json
{
  "title": "Arrow keys not recorded in input fields",
  "description": "Clicked input, pressed Up/Down arrows to adjust value. No arrow key events recorded.",
  "severity": "High",
  "linkedIssue": "NEW"
}
```

## 🔗 Integration with Linear

Use the exported JSON to create issues in Linear:

1. Export issues from the website
2. For each issue in the JSON:
   - Create a sub-issue under CON-6578
   - Use the title and description from JSON
   - Add severity label
   - Add test website URL as reference
   - If existing CON-#### issue, link it

### Linear Issue Template:
```
Title: [Extension] [Website/Category] - [Brief Description]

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

Linked Issue: [CON-XXXX if applicable, or NEW]
```

## 🛠️ Build & Deploy

### Build for Production:
```bash
npm run build
```

Output: `dist/` folder

### Deploy Options:

#### Option A: Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

#### Option B: GitHub Pages
```bash
# Push to GitHub (see below)
# Then enable GitHub Pages in repository settings
```

## 📦 GitHub Setup

### 1. Create GitHub Repository
```bash
git config user.email "vardhman@contextqa.com"
git config user.name "Vardhaman Jain"
git add .
git commit -m "Initial commit: ContextQA extension test suite"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/contextqa-extension-tests.git
git push -u origin main
```

### 2. Deploy to Vercel
```bash
npm i -g vercel
vercel --prod
```

Your site will be live at: `https://contextqa-extension-tests.vercel.app`

### 3. GitHub Pages Alternative
In repo settings:
1. Go to Settings → Pages
2. Set "Build and deployment" source to "GitHub Actions"
3. Create `.github/workflows/deploy.yml`

## 📈 Expected Outcomes

### Week 1:
- Discover 15-20 existing issues from CON-6578
- Confirm extension gaps in core functionality

### Week 2:
- Discover 10-15 NEW gaps not yet documented
- Identify patterns across categories

### Week 3+:
- Comprehensive gap report
- Prioritized issue list by severity/impact
- Recommendations for extension improvements

## 🐛 Known Limitations

- Some tests require specific website context (e.g., SAP WebGUI)
- Extension state may persist between tests (refresh page if needed)
- Certain interactions (file upload dialog) may not fully simulate real scenarios
- WebSocket simulation is basic (not full real-time collaboration)

## 📝 Notes

- Each test is independent; can be run in any order
- Issue logger is in-browser only (refresh loses data unless exported)
- Always export JSON before closing/refreshing if issues need to be preserved
- Testing works best with clean extension installation

## 🔗 Resources

- [ContextQA Documentation](https://docs.contextqa.com)
- [CON-6578 (All SAP Extension Issues)](https://linear.app/contextqa/issue/CON-6578)
- [the-internet.herokuapp.com (Test reference)](https://the-internet.herokuapp.com)
- [Chrome DevTools Inspector](chrome://extensions)

## 👨‍💻 Development

Built with:
- **React 18** - UI framework
- **Vite** - Build tool
- **CSS3** - Styling

### Project Structure:
```
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── tests/
│   │   ├── TestKeyboard.jsx
│   │   ├── TestElements.jsx
│   │   ├── TestDOM.jsx
│   │   ├── TestInteractions.jsx
│   │   ├── TestForms.jsx
│   │   ├── TestDynamic.jsx
│   │   ├── TestSpecial.jsx
│   │   └── TestAccessibility.jsx
│   └── components/
│       ├── TestCase.jsx
│       ├── TestCase.css
│       ├── IssueLogger.jsx
│       └── IssueLogger.css
└── README.md
```

## 📞 Support

For questions about testing methodology or found issues, refer to:
- The gap analysis document (shows expected vs actual behaviors)
- CON-6578 sub-issues (existing known gaps)
- Test descriptions within each category

---

**Happy Testing! 🚀**

Generated for ContextQA Extension v2.1.19 Testing Initiative
