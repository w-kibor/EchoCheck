# EchoCheck Dashboard - Quick Start

## Running the Application

### Development Mode
```bash
npm run dev
```
Visit `http://localhost:3000`

### Production Build
```bash
npm run build
npm run start
```

## Dashboard Features

### 1. **Input Methods**

#### HTML Snippet Mode
Paste raw HTML code to audit:
```html
<html>
  <body>
    <h1>My Page</h1>
    <img src="photo.jpg" />
    <button>Click Me</button>
  </body>
</html>
```

#### Website URL Mode
Enter a public website URL to audit:
- `example.com` (will auto-add https://)
- `https://example.com/page`
- Works with any public URL

### 2. **Severity Header**

Shows three key metrics:

| Metric | Meaning | Color |
|--------|---------|-------|
| **Critical Blockers** | Completely prevent access | 🔴 Red |
| **Serious Issues** | Severely impair access | 🟡 Yellow |
| **A11y Score** | Overall accessibility (0-100) | 🟢 Green (good) |

**Example Result:**
```
Critical Blockers: 2
Serious Issues: 1
Score: 80/100

Summary: "⚠ Found 2 critical blocker(s) preventing access for disabled users."
```

### 3. **Action Cards**

Each issue is shown as an expandable card with:

**Always Visible:**
- Issue status (Critical/Serious)
- Problem title
- How many times it appears
- Quick explanation

**When Expanded:**
- **Why This Matters** - Plain English impact on users
- **How to Fix It** - Step-by-step fix instructions
- **Affected Element** - HTML code snippet
- **Technical Details** - Rule ID, severity score
- **WCAG Tip** - Why this helps all users

### 4. **Sorting**

Two sorting options:
- **Most Severe** - Highest impact issues first (recommended)
- **Most Frequent** - Issues appearing most often (batch fixes)

## Example Scenarios

### Scenario 1: Missing Image Alt Text

**Severity Header Shows:**
- Critical Blockers: 1
- Score: 90

**Card Shows:**
```
[CRITICAL] Images Missing Description
Appears 3 times

Why This Matters:
Images without alt text are completely inaccessible to blind and 
low-vision users. They cannot understand the visual content.

How to Fix It:
Add alt="..." attribute to every <img> tag describing what the 
image shows. Example:
<img src="photo.jpg" alt="Team members smiling at camera" />

Affected Element:
<img src="banner.jpg" />
```

### Scenario 2: Low Color Contrast

**Severity Header Shows:**
- Critical Blockers: 1
- Serious Issues: 1
- Score: 85

**Card Shows:**
```
[CRITICAL] Insufficient Color Contrast
Appears 5 times

Why This Matters:
Low contrast text is unreadable for users with low vision. They 
won't be able to read essential information on your page.

How to Fix It:
Use darker text or lighter background so there's at least 4.5:1 
contrast ratio between text and background.

Current: Light gray (#999) on white = bad
Fixed: Dark gray (#333) on white = good

Affected Element:
<p style="color: #999;">Important text</p>

Technical Details:
Rule ID: color-contrast
Impact Score: 100% severity
```

### Scenario 3: Missing Form Labels

**Severity Header Shows:**
- Critical Blockers: 1
- Score: 90

**Card Shows:**
```
[CRITICAL] Form Field Without Label
Appears 2 times

Why This Matters:
Form fields without labels confuse screen reader users. They 
won't know what data to enter. Also confusing for users with 
cognitive disabilities.

How to Fix It:
Add a <label> tag associated with the input:
<label for="email">Email Address:</label>
<input id="email" type="email" />

Bad (no label):
<input type="email" placeholder="Your email" />

Good (with label):
<label for="email">Email:</label>
<input id="email" type="email" />

Affected Element:
<input type="text" name="name" />
```

## Best Practices for Using EchoCheck

1. **Fix Critical Issues First** - These completely block disabled users
2. **Batch Similar Issues** - Sort by "Most Frequent" to fix multiple instances together
3. **Test in Real Browsers** - After fixing, verify with keyboard + screen reader
4. **Use Semantic HTML** - Proper headings, lists, buttons prevent many issues
5. **Check Color Contrast** - Use a tool like WebAIM Contrast Checker
6. **Add Alt Text** - Describe images for blind users
7. **Label Form Fields** - Every input needs a label
8. **Test with Keyboard** - Tab through the whole site

## Understanding Impact Scores

```
Score = 100 - (Critical_Count × 10) - (Serious_Count × 5)

Examples:
- 0 issues = 100 (Perfect) ✓
- 1 critical = 90
- 1 critical + 2 serious = 80
- 3 critical + 5 serious = 50
- 10+ issues = Below 50 (Major work needed)
```

**Score Interpretation:**
- **90-100**: Excellent accessibility
- **70-89**: Good, fix remaining serious issues
- **50-69**: Fair, needs work on critical issues
- **Below 50**: Major accessibility problems

## Common Issues & Fixes

### Missing Alt Text
```html
❌ Bad:
<img src="photo.jpg" />

✅ Good:
<img src="photo.jpg" alt="Sarah speaking at a conference" />
```

### Missing Form Labels
```html
❌ Bad:
<input type="email" placeholder="Email" />

✅ Good:
<label for="email">Email:</label>
<input id="email" type="email" />
```

### Low Contrast Text
```html
❌ Bad (gray text on white):
<p style="color: #999;">Important info</p>

✅ Good (dark text on white):
<p style="color: #333;">Important info</p>
```

### Missing Button Text
```html
❌ Bad:
<button>×</button>

✅ Good:
<button aria-label="Close dialog">×</button>
```

### Improper Heading Order
```html
❌ Bad (skips h2):
<h1>Page Title</h1>
<h3>Subsection</h3>

✅ Good (proper hierarchy):
<h1>Page Title</h1>
<h2>Subsection</h2>
<h3>Sub-subsection</h3>
```

## API Usage (For Developers)

### Via Dashboard UI
Just paste HTML or enter URL, results display automatically.

### Via REST API
```bash
# Audit HTML
curl -X POST http://localhost:3000/api/audit \
  -H "Content-Type: application/json" \
  -d '{"html": "<html><body><button>Click</button></body></html>"}'

# Audit URL
curl -X POST http://localhost:3000/api/audit \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

### Via TypeScript
```typescript
import { auditAccessibility } from '@/services/auditService';

// Audit HTML
const result = await auditAccessibility({
  html: '<html><body><button>Click</button></body></html>'
});

// Audit URL
const result = await auditAccessibility({
  url: 'https://example.com',
  timeout: 15000
});
```

## What Gets Audited

✅ **Included (Critical Blockers Only):**
- Color contrast
- Missing alt text
- Missing form labels
- Missing button/link names
- Heading order
- Image alt text
- Form field validation

❌ **Excluded (Too Minor):**
- Minor contrast issues (4.2:1 vs 4.5:1)
- Redundant alt text
- Minor ARIA enhancements
- Code quality issues
- Performance issues

---

**Made with ♿ for accessibility**
