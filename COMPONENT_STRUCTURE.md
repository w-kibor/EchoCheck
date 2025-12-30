# EchoCheck Dashboard - Visual Component Breakdown

## Dashboard Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     SKIP LINK (Hidden)                      │
│              (Press Tab to see, Jump to main)               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  ♿ EchoCheck                                                │
│  Accessibility Auditing Tool for Critical Blockers          │
│  Identify issues that prevent disabled users from accessing│
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  [HTML SNIPPET]  [WEBSITE URL]                              │
│   (Tab interface, switch between input modes)               │
└─────────────────────────────────────────────────────────────┘

┌─ INPUT FORM ──────────────────────────────────────────────┐
│                                                              │
│  Paste HTML to Audit                                        │
│  ────────────────────────────────────────────────────────  │
│  [                                                      ]   │
│  [  Large textarea for HTML or URL input                ]   │
│  [  Placeholder shows example HTML                     ]   │
│  [  Character counter: 245 characters                  ]   │
│  [                                                      ]   │
│                                                              │
│  [  START ACCESSIBILITY AUDIT  ]  (Full width button)       │
│                                                              │
│  Tips:                                                       │
│  • Include all semantic HTML tags                           │
│  • Check for missing alt text on images                    │
│  • Ensure form inputs have labels                          │
│  • Verify color contrast is sufficient                     │
│                                                              │
└──────────────────────────────────────────────────────────┘

┌─ RESULTS SECTION (After Audit) ──────────────────────────┐
│                                                              │
│  ┌─ SEVERITY HEADER ────────────────────────────────────┐  │
│  │                                                        │  │
│  │  ✓ No critical or serious issues found!              │  │
│  │  (Or: ⚠ Found 2 critical blocker(s)...)              │  │
│  │                                                        │  │
│  │  ┌──────────┬──────────┬──────────┐                  │  │
│  │  │ Critical │ Serious  │ A11y     │                  │  │
│  │  │          │          │ Score    │                  │  │
│  │  │    2     │    1     │   80     │                  │  │
│  │  │ Blockers │ Issues   │ out of   │                  │  │
│  │  │ Prevent  │ Severely │  100     │                  │  │
│  │  │   all    │ impair   │          │                  │  │
│  │  │  access  │  access  │          │                  │  │
│  │  └──────────┴──────────┴──────────┘                  │  │
│  │                                                        │  │
│  │  What this means:                                     │  │
│  │  ■ Critical Blockers: Disabled users cannot access    │  │
│  │  ■ Serious Issues: Disabled users have difficulty     │  │
│  │  ■ Score: Higher is better (100 = fully accessible)   │  │
│  │                                                        │  │
│  └────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌─ ACTION CARDS ───────────────────────────────────────┐  │
│  │                                                        │  │
│  │  Sort by: [MOST SEVERE] [MOST FREQUENT]              │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │ [CRITICAL] Low Contrast Text              [+] │ │  │
│  │  │ Appears 5 times                             │ │  │
│  │  │ Unreadable text is inaccessible...         │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │    ↓ (Expands to show)                              │  │
│  │    Why This Matters:                                 │  │
│  │    Low contrast text is unreadable for users with    │  │
│  │    low vision. They won't be able to read essential  │  │
│  │    information.                                       │  │
│  │                                                        │  │
│  │    How to Fix It:                                     │  │
│  │    ┌─────────────────────────────────────────────┐   │  │
│  │    │ Increase contrast ratio to 4.5:1 minimum    │   │  │
│  │    │ Use darker text or lighter background       │   │  │
│  │    └─────────────────────────────────────────────┘   │  │
│  │                                                        │  │
│  │    Affected Element:                                  │  │
│  │    <p style="color: #999;">Gray text</p>            │  │
│  │                                                        │  │
│  │    Technical Details:                                 │  │
│  │    Rule ID: color-contrast                            │  │
│  │    Impact Score: 100% severity                        │  │
│  │                                                        │  │
│  │    💡 This follows WCAG 2.1 guidelines. Fixing this   │  │
│  │    helps all users, not just people with disabilities │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │ [CRITICAL] Missing Image Alt Text          [+] │ │  │
│  │  │ Appears 2 times                             │ │  │
│  │  │ Images are completely inaccessible...     │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │ [SERIOUS] Form Label Missing                [+] │ │  │
│  │  │ Appears 1 time                              │ │  │
│  │  │ Screen reader users can't identify fields... │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  │                                                        │  │
│  └────────────────────────────────────────────────────┘  │
│                                                              │
│  Audited: January 2, 2025 3:45 PM                          │
│  URL: https://example.com                                  │
│                                                              │
└──────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  Made with ♿ for accessibility                             │
│  Built with Next.js + axe-core + jsdom                     │
│                                                               │
│  EchoCheck focuses on critical blockers that prevent        │
│  disabled users from completing actions.                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
Dashboard
├── Header
│   ├── Logo (♿)
│   ├── Title (h1)
│   └── Subtitle
│
├── Input Mode Tabs (role="tablist")
│   ├── HTML Snippet Tab
│   └── Website URL Tab
│
├── HtmlInput OR UrlInput
│   ├── Heading (h2)
│   ├── Description
│   ├── Form
│   │   ├── Label
│   │   ├── Textarea/Input
│   │   ├── Help Text
│   │   └── Submit Button (aria-busy)
│   └── Tips Section (ul > li)
│
├── Error Display (role="alert", aria-live="assertive")
│
├── Results Section (When data available)
│   │
│   ├── SeverityHeader
│   │   ├── Summary Status Box
│   │   │   └── Status Message (role="status", aria-live="polite")
│   │   │
│   │   └── Metrics Grid
│   │       ├── Critical Count Card (aria-label)
│   │       ├── Serious Count Card (aria-label)
│   │       └── A11y Score Card (aria-label)
│   │
│   ├── ActionCards
│   │   ├── Sort Controls (role="group", aria-labelledby)
│   │   │   ├── Most Severe Button (aria-pressed)
│   │   │   └── Most Frequent Button (aria-pressed)
│   │   │
│   │   └── Cards List (No Issues → OR Card Items)
│   │       ├── Card 1 (article)
│   │       │   ├── Button Header (aria-expanded, aria-controls)
│   │       │   │   ├── Impact Badge
│   │       │   │   ├── Problem Title (h3)
│   │       │   │   ├── User Impact Preview
│   │       │   │   └── Expand Icon
│   │       │   │
│   │       │   └── Details (Hidden, aria-hidden until expanded)
│   │       │       ├── Why This Matters (h4)
│   │       │       ├── How to Fix It (h4 + code)
│   │       │       ├── Affected Element (h4 + code)
│   │       │       ├── Technical Details (h4)
│   │       │       └── WCAG Tip
│   │       │
│   │       ├── Card 2...
│   │       └── Card N...
│   │
│   └── Metadata (time element)
│
└── Footer
    └── Copyright & Description
```

## Semantic HTML Structure

```html
<div><!-- Main container -->
  <a href="#main-content" class="sr-only">Skip to main content</a>
  
  <header>
    <h1>EchoCheck</h1>
    <p>Subtitle</p>
  </header>
  
  <nav role="tablist">
    <!-- Input mode tabs -->
  </nav>
  
  <main id="main-content">
    <!-- Input form: HtmlInput or UrlInput -->
    <section aria-labelledby="form-title">
      <h2 id="form-title">Paste HTML to Audit</h2>
      <form>...</form>
    </section>
    
    <!-- Results: SeverityHeader + ActionCards -->
    {result && (
      <>
        <section aria-labelledby="severity-title">
          <h2 id="severity-title">Audit Results Summary</h2>
          <!-- Severity metrics -->
        </section>
        
        <section aria-labelledby="cards-title">
          <h2 id="cards-title">Issues to Fix</h2>
          <!-- Action cards -->
        </section>
      </>
    )}
  </main>
  
  <footer>
    <p>Copyright & info</p>
  </footer>
</div>
```

## Color Flow in Card States

### Card: Collapsed State
```
┌─────────────────────────┐
│ Background: red-50      │  ← Light red background
│ Border: red-700         │  ← Dark red left border
│ [CRITICAL]              │  ← Red badge with white text
│ Problem Title           │  ← Dark gray text
│ Brief explanation...    │  ← Slightly lighter gray
│ Hover: bg-red-100       │  ← Slightly darker on hover
└─────────────────────────┘
```

### Card: Expanded State
```
┌─────────────────────────┐
│ Header (same as above)  │
├─────────────────────────┤← Red-700 top border
│ Content sections        │
│                         │
│ Why This Matters:       │← Heading
│ [Full explanation]      │← Dark gray text
│                         │
│ How to Fix It:          │← Heading
│ ┌─────────────────────┐ │
│ │ [Fix in highlight]  │ │← Red-100 background
│ └─────────────────────┘ │
│                         │
│ Affected Element:       │← Heading
│ <code>HTML</code>       │← Monospace, gray-800
│                         │
│ Technical Details:      │← Gray-50 background
│ Rule: color-contrast    │
│                         │
│ 💡 WCAG Tip            │← Blue-50 background
└─────────────────────────┘
```

## Responsive Breakpoints

### Mobile (< 768px)
```
┌─────────────────────────────┐
│ Header (centered)           │
├─────────────────────────────┤
│ [HTML] [URL] (stacked)      │
├─────────────────────────────┤
│ Input form (full width)     │
├─────────────────────────────┤
│ Severity metrics            │
│ (stacked vertically)        │
├─────────────────────────────┤
│ Cards (single column)       │
└─────────────────────────────┘
Touch targets: 44×44px minimum
Font size: 16px (no zoom on input)
```

### Tablet (768px - 1024px)
```
┌──────────────────────────────────────┐
│ Header (centered)                    │
├──────────────────────────────────────┤
│ [HTML] [URL] (side by side)          │
├──────────────────────────────────────┤
│ Input form (full width)              │
├──────────────────────────────────────┤
│ Severity metrics (2-column grid)     │
├──────────────────────────────────────┤
│ Cards (single column)                │
└──────────────────────────────────────┘
```

### Desktop (> 1024px)
```
┌─────────────────────────────────────────────┐
│ Header (centered)                           │
├─────────────────────────────────────────────┤
│ [HTML] [URL] (inline)                       │
├─────────────────────────────────────────────┤
│ Input form (max-width: 800px, centered)     │
├─────────────────────────────────────────────┤
│ Severity metrics (3-column grid)            │
├─────────────────────────────────────────────┤
│ Cards (single column)                       │
└─────────────────────────────────────────────┘
Max width: 56rem (896px)
Margin auto for centering
```

## Focus Flow (Tab Order)

```
1. Skip Link (hidden, appears on Tab)
   ↓
2. Input Mode Tabs
   - HTML Snippet
   - Website URL
   ↓
3. Form Fields
   - Textarea/Input
   - Submit Button
   ↓
4. Results (if visible)
   - Card Headers (expandable)
   - Sort Buttons
   ↓
5. Links in Footer
```

## ARIA Live Regions

```
Polite Announcements (aria-live="polite"):
- Status updates after audit completes
- Sort button changes
- Metric updates

Assertive Announcements (aria-live="assertive"):
- Error messages
- Validation failures
- Critical issues found
```

---

**Complete visual and semantic structure for maximum accessibility**
