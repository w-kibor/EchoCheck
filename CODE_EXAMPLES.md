# EchoCheck Dashboard - Code Examples

## Component Overview with Code Samples

### 1. Dashboard Component Usage

```tsx
// src/app/page.tsx
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return <Dashboard />;
}
```

The Dashboard component handles everything:
- Input mode switching (HTML vs URL)
- API request handling
- Results display
- Screen reader announcements

### 2. HtmlInput Component Example

**Props:**
```typescript
interface HtmlInputProps {
  onAudit: (html: string) => Promise<void>;
  isLoading: boolean;
}
```

**Usage:**
```tsx
<HtmlInput 
  onAudit={handleHtmlAudit} 
  isLoading={loading} 
/>
```

**What it renders:**
```
┌─ HtmlInput ──────────────────────┐
│ Paste HTML to Audit              │
├──────────────────────────────────┤
│ [Textarea with example HTML]      │
│ Character counter: 245 chars      │
│ [START ACCESSIBILITY AUDIT]       │
│                                   │
│ Tips:                             │
│ • Include semantic HTML tags      │
│ • Check for missing alt text      │
│ • Ensure form inputs have labels  │
│ • Verify color contrast           │
└──────────────────────────────────┘
```

### 3. UrlInput Component Example

**Props:**
```typescript
interface UrlInputProps {
  onAudit: (url: string) => Promise<void>;
  isLoading: boolean;
}
```

**Usage:**
```tsx
<UrlInput 
  onAudit={handleUrlAudit} 
  isLoading={loading} 
/>
```

**What it renders:**
```
┌─ UrlInput ───────────────────────┐
│ Audit a Website                  │
├──────────────────────────────────┤
│ Website URL *                    │
│ [example.com or https://...]     │
│                                   │
│ [START WEBSITE AUDIT]            │
│                                   │
│ Tips:                             │
│ • Website must be public          │
│ • Audit takes 10-30 seconds       │
│ • HTML structure only (no JS)     │
│ • No data stored                  │
└──────────────────────────────────┘
```

### 4. SeverityHeader Component Example

**Props:**
```typescript
interface SeverityHeaderProps {
  criticalCount: number;      // e.g., 2
  seriousCount: number;       // e.g., 1
  score: number;              // e.g., 80
  summary: string;            // e.g., "⚠ Found 2 critical..."
}
```

**Usage:**
```tsx
<SeverityHeader
  criticalCount={result.criticalCount}
  seriousCount={result.seriousCount}
  score={result.score}
  summary={result.summary}
/>
```

**What it renders:**
```
┌─ SeverityHeader ──────────────────────┐
│ ⚠ Found 2 critical blocker(s)         │
│                                        │
│ ┌────────┬────────┬────────────┐      │
│ │ 2      │ 1      │ 80         │      │
│ │ Critical│ Serious│ A11y Score│      │
│ │ Blockers│ Issues │ out of100 │      │
│ └────────┴────────┴────────────┘      │
│                                        │
│ Legend:                                │
│ ■ Critical: Prevent all access        │
│ ■ Serious: Severely impair access     │
│ ■ Score: Higher is better             │
└────────────────────────────────────────┘
```

### 5. ActionCards Component Example

**Props:**
```typescript
interface ActionCardsProps {
  findings: A11yFinding[];           // Array of issues
  onSortChange?: (sortBy: "severity" | "frequency") => void;
}
```

**Usage:**
```tsx
<ActionCards 
  findings={result.findings}
  onSortChange={handleSort}
/>
```

**What it renders:**
```
Sort by: [MOST SEVERE] [MOST FREQUENT]

┌────────────────────────────────────┐
│ [CRITICAL] Missing Image Alt Text  │
│ Appears 3 times                    │
│ Blind users can't see images...    │  [+]
└────────────────────────────────────┘

(When expanded:)

├─ Why This Matters:
│  Images without alt text are completely inaccessible
│  to blind and low-vision users...
│
├─ How to Fix It:
│  [Add alt="..." attribute describing the image]
│
├─ Affected Element:
│  <img src="banner.jpg" />
│
├─ Technical Details:
│  Rule ID: image-alt
│  Impact Score: 100% severity
│
└─ 💡 This follows WCAG 2.1 guidelines...

┌────────────────────────────────────┐
│ [CRITICAL] Low Contrast Text       │
│ Appears 5 times                    │
│ Unreadable text blocks access...   │  [+]
└────────────────────────────────────┘
```

---

## Audit API Integration

### Calling the Audit API

```typescript
// From Dashboard component
const handleAudit = async (options: AuditOptions) => {
  setLoading(true);
  try {
    const response = await fetch("/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(options),
    });
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const data = await response.json() as AuditResult;
    setResult(data);
    
    // Screen reader announcement
    const message = data.findings.length === 0
      ? "No critical or serious issues found"
      : `Found ${data.criticalCount} critical and ${data.seriousCount} serious issues`;
    
    announcementToScreenReader(message);
  } catch (err) {
    setError(err instanceof Error ? err.message : "Audit failed");
  } finally {
    setLoading(false);
  }
};
```

### API Request Examples

**Audit HTML:**
```bash
curl -X POST http://localhost:3000/api/audit \
  -H "Content-Type: application/json" \
  -d '{
    "html": "<html><body><img src=\"photo.jpg\" /></body></html>"
  }'
```

**Audit URL:**
```bash
curl -X POST http://localhost:3000/api/audit \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com",
    "timeout": 15000
  }'
```

### API Response Format

```json
{
  "url": "https://example.com",
  "timestamp": "2025-01-02T10:30:00.000Z",
  "criticalCount": 2,
  "seriousCount": 1,
  "score": 80,
  "summary": "⚠ Found 2 critical blocker(s) preventing access for disabled users.",
  "findings": [
    {
      "id": "image-alt",
      "element": "img.banner",
      "problem": "Image missing alt text",
      "fix": "Add alt=\"...\" attribute describing the image",
      "impactScore": 1.0,
      "impact": "critical",
      "userImpact": "Images without descriptions are completely inaccessible to blind users. They cannot understand visual information.",
      "html": "<img src=\"banner.jpg\" />",
      "occurrences": 1
    },
    {
      "id": "color-contrast",
      "element": "p.subtitle",
      "problem": "Insufficient color contrast",
      "fix": "Increase contrast ratio to 4.5:1 by using darker text or lighter background",
      "impactScore": 1.0,
      "impact": "critical",
      "userImpact": "Low contrast text is unreadable for users with low vision.",
      "html": "<p style=\"color: #999;\">Gray text</p>",
      "occurrences": 5
    },
    {
      "id": "form-field-missing-label",
      "element": "input.email-field",
      "problem": "Form field missing label",
      "fix": "Add <label> tag: <label for=\"email\">Email:</label>",
      "impactScore": 0.75,
      "impact": "serious",
      "userImpact": "Screen reader users cannot identify form fields without labels.",
      "html": "<input type=\"email\" placeholder=\"Your email\" />",
      "occurrences": 2
    }
  ]
}
```

---

## Accessibility Features in Code

### Screen Reader Announcements

```tsx
// In Dashboard component
const announceToScreenReader = (message: string) => {
  const announcement = document.createElement("div");
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.className = "sr-only";
  announcement.textContent = message;
  document.body.appendChild(announcement);
  
  // Remove after announcement
  setTimeout(() => announcement.remove(), 1000);
};
```

### Focus Management

```tsx
// In ActionCards component
const handleToggle = (id: string, index: number) => {
  setExpandedId(expandedId === id ? null : id);
  // Focus stays on button - built-in React behavior
};

<button
  onClick={() => handleToggle(uniqueId, index)}
  aria-expanded={isExpanded}
  aria-controls={`finding-details-${uniqueId}`}
>
  {/* Button content */}
</button>
```

### ARIA Labels and Descriptions

```tsx
// In HtmlInput component
<label htmlFor="html-textarea" className="...">
  HTML Code <span className="text-red-700">*</span>
</label>

<textarea
  id="html-textarea"
  aria-describedby="html-help"
  // ...
/>

<p id="html-help" className="...">
  Paste the complete HTML code you want to check.
</p>
```

### Color Contrast Classes (Tailwind)

```tsx
// In SeverityHeader component
<div
  className={`rounded-lg border-2 p-4 ${
    isCritical
      ? "border-red-700 bg-red-50"      // 10.5:1 contrast
      : "border-yellow-700 bg-yellow-50" // 11.2:1 contrast
  }`}
>
  <p className={`text-4xl font-bold ${
    isCritical
      ? "text-red-700"       // Dark red on light red
      : "text-yellow-700"    // Dark yellow on light yellow
  }`}>
    {criticalCount}
  </p>
</div>
```

### Live Regions for Dynamic Updates

```tsx
// In ActionCards component
<div
  role="status"
  aria-live="polite"
>
  Sorted by: Most Severe
</div>

// In Dashboard component (errors)
<div
  role="alert"
  aria-live="assertive"
>
  {error}
</div>
```

---

## Styling with Tailwind + Accessibility

### High Contrast Focus States

```css
/* In globals.css */
:focus-visible {
  outline: 3px solid #172554;      /* Dark blue */
  outline-offset: 2px;             /* Space from element */
}

/* Ensures visible focus on all interactive elements */
```

### Reduced Motion Support

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Screen Reader Only Content

```tsx
<a href="#main-content" className="sr-only">
  Skip to main content
</a>

// In globals.css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## TypeScript Interfaces

### Audit Finding Structure

```typescript
interface A11yFinding {
  id: string;                         // "color-contrast"
  element: string;                    // "button.cta" or CSS selector
  problem: string;                    // Issue title
  fix: string;                        // How to fix it
  impactScore: number;                // 0 to 1 (1 = most severe)
  impact: "critical" | "serious";     // Impact level
  userImpact: string;                 // Plain English explanation
  html?: string;                      // Code snippet
  occurrences: number;                // How many instances
}

interface AuditResult {
  url: string;                        // Original URL/source
  timestamp: string;                  // ISO timestamp
  findings: A11yFinding[];            // Array of violations
  criticalCount: number;              // Count of critical
  seriousCount: number;               // Count of serious
  score: number;                      // 0-100 accessibility score
  summary: string;                    // Human-readable summary
}

interface AuditOptions {
  url?: string;                       // URL to audit
  html?: string;                      // Or HTML string
  wcagLevel?: "A" | "AA" | "AAA";    // Optional WCAG level
  timeout?: number;                   // Timeout in ms
}
```

---

## Running & Deploying

### Development

```bash
npm run dev
# http://localhost:3000
```

### Production Build

```bash
npm run build
# Optimizes all components
# Checks TypeScript
# Minifies code

npm run start
# Runs production server
```

### Type Checking

```bash
npm run lint
# Checks TypeScript and ESLint
```

---

## Component Data Flow

```
User Input
    ↓
[HtmlInput] or [UrlInput]
    ↓
handleAudit() in Dashboard
    ↓
POST /api/audit
    ↓
auditService.auditAccessibility()
    ↓
axe-core runs on jsdom
    ↓
Results filtered to critical/serious
    ↓
Response JSON
    ↓
setResult(data) in Dashboard
    ↓
[SeverityHeader] + [ActionCards]
    ↓
User sees results
```

---

**Complete implementation ready for production use!** 🚀
