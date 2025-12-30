# EchoCheck Dashboard - UI Components Guide

## Overview

The EchoCheck Dashboard is a fully accessible, high-contrast interface designed for auditing HTML for accessibility issues. It follows WCAG 2.1 guidelines and focuses on critical blockers only.

## Components Architecture

```
Dashboard (Main Orchestrator)
├── HtmlInput / UrlInput (Input modes)
├── SeverityHeader (Summary with metrics)
└── ActionCards (Detailed findings)
```

## Component Details

### 1. Dashboard Component
**File:** `src/components/Dashboard.tsx`

Main orchestrator that manages:
- Input mode switching (HTML vs URL)
- Audit request handling
- Result display
- Screen reader announcements

**Features:**
- Skip link for keyboard navigation
- Tabbed interface for input mode selection
- Error handling with live region announcements
- Responsive layout (mobile-first)
- Full semantic HTML structure

**Accessibility Features:**
- ARIA tabs for input mode selection
- Status announcements via `aria-live="polite"`
- Alert announcements via `role="alert"`
- Skip navigation link
- Proper heading hierarchy

### 2. HtmlInput Component
**File:** `src/components/HtmlInput.tsx`

Allows users to paste HTML snippets for auditing.

**Features:**
- Large textarea with code formatting
- Character counter
- Input validation with error feedback
- Helpful placeholder showing example HTML
- Tips section with accessibility checklist
- Semantic labels and descriptions

**Accessibility Features:**
```typescript
- <label> with proper association via htmlFor
- aria-describedby pointing to help text
- aria-busy when loading
- role="alert" for errors with aria-live="assertive"
- Focus visible on buttons
- Disabled state management
```

### 3. UrlInput Component
**File:** `src/components/UrlInput.tsx`

Allows users to enter website URLs for auditing.

**Features:**
- URL validation (must be valid URL format)
- Automatic https:// prefix if not provided
- Loading state with spinner animation
- Privacy and security note
- Tips about server-side auditing
- Error handling with validation feedback

**Accessibility Features:**
- URL input type with pattern validation
- aria-describedby for explanatory text
- Live region announcements for errors
- Clear disabled state indication
- Loading spinner with aria-hidden

### 4. SeverityHeader Component
**File:** `src/components/SeverityHeader.tsx`

Displays audit summary with color-coded metrics.

**Design Principles:**
- **High Contrast**: Red for critical, yellow for serious, green for good
- **Clear Labels**: No ambiguity about what numbers mean
- **Educational**: Legend explains impact
- **Color + Text**: Never color-only (red text + "Critical")

**Metrics Displayed:**
- Critical Count (red) - Complete blockers
- Serious Count (yellow) - Severe impediments
- A11y Score (0-100) - Overall accessibility rating

**Color Palette:**
```
Critical Issues:
  - Border: #b91c1c (red-700)
  - Background: #fef2f2 (red-50)
  - Text: #7f1d1d (red-900)

Serious Issues:
  - Border: #b45309 (yellow-700)
  - Background: #fefce8 (yellow-50)
  - Text: #713f12 (yellow-900)

No Issues:
  - Border: #15803d (green-700)
  - Background: #f0fdf4 (green-50)
  - Text: #15534a (green-900)
```

**Accessibility Features:**
- aria-labelledby linking title to description
- role="status" for live updates
- aria-label on metric cards
- Legend explaining color meaning
- High contrast ratios (WCAG AA+)

### 5. ActionCards Component
**File:** `src/components/ActionCards.tsx`

Displays detailed findings in expandable cards with layman's language.

**Card Structure:**
```
┌─────────────────────────────────────┐
│ [CRITICAL] Issue Title      [+]     │  ← Always visible
│ Brief explanation...              │
└─────────────────────────────────────┘
  ↓ (On expand)
┌─────────────────────────────────────┐
│ Why This Matters:                   │
│ Full user impact explanation        │
│                                     │
│ How to Fix It:                      │
│ [Fix steps in highlight box]        │
│                                     │
│ Affected Element:                   │
│ <code>HTML snippet</code>           │
│                                     │
│ Technical Details:                  │
│ Rule ID: color-contrast             │
│ Impact Score: 100% severity         │
└─────────────────────────────────────┘
```

**Features:**
- Collapsible/expandable cards
- Sort by severity or frequency
- Shows occurrence count (e.g., "5 occurrences")
- Layman's language for "Why This Matters"
- Technical details for developers
- WCAG reference tip

**Language Approach:**

Instead of: "Insufficient color contrast on button text"
We say: "Low contrast text is unreadable for users with low vision. They won't be able to read essential information."

Instead of: "Missing form field label"
We say: "Form fields without labels confuse screen reader users. They won't know what data to enter."

**Sorting Options:**
1. **Most Severe** - Critical issues first, ordered by impact score
2. **Most Frequent** - Issues appearing most often, helps batch fixes

**Accessibility Features:**
```typescript
- aria-expanded on expandable buttons
- aria-controls linking button to content
- role="article" on card container
- Semantic HTML (h3, h4 for card structure)
- Focus visible on expand buttons
- Keyboard navigable (Enter/Space to expand)
- aria-label for custom elements
- Live region for sort changes
```

## Color Palette (High Contrast A11y Design)

The dashboard uses a deliberately high-contrast color scheme suitable for users with color blindness or low vision:

```
Primary Colors:
- Gray (Text): #1F2937 (gray-800)
- Black (Headers): #000000
- White (Background): #FFFFFF

Status Colors (WCAG AAA Compliant):
- Critical: #991B1B (red-900) on #FEF2F2 (red-50)
- Serious: #78350F (yellow-900) on #FEFCE8 (yellow-50)
- Success: #166534 (green-900) on #F0FDF4 (green-50)

Interaction Colors:
- Focus Ring: #1e3a8a (blue-900) 3px
- Border: #D1D5DB (gray-300)
- Hover: Slightly darker background
```

## Keyboard Navigation

The dashboard is fully keyboard navigable:

1. **Tab** - Move between interactive elements
2. **Shift+Tab** - Move backwards
3. **Enter/Space** - Activate buttons, expand cards
4. **Arrow Keys** - Navigate within tabs
5. **Skip Link** - Press Tab on page load to jump to main content

## Screen Reader Experience

All components include:
- Proper semantic HTML (buttons, sections, lists)
- ARIA labels where needed
- Live regions for dynamic updates
- Status and alert announcements
- Alternative text via aria-label or title
- Hidden decorative elements (aria-hidden="true")

## Responsive Design

- **Mobile (<768px)**: Single column, larger touch targets
- **Tablet (768px+)**: Two-column layout where appropriate
- **Desktop (1024px+)**: Full multi-column grid

All content remains accessible and readable at any size.

## Usage Example

```tsx
import Dashboard from '@/components/Dashboard';

export default function Home() {
  return <Dashboard />;
}
```

## Testing Accessibility

To verify the dashboard is truly accessible:

1. **Keyboard Only**: Unplug mouse, navigate with Tab/Shift+Tab/Enter
2. **Screen Reader**: Test with NVDA (Windows) or JAWS
3. **Color Blind**: Use Windows High Contrast mode
4. **Vision**: Zoom to 200%, verify text still readable
5. **Motor**: Test with switch control or voice commands

---

**Built with ♿ for accessibility**
