# EchoCheck - Accessibility (A11y) Auditing Tool

> **Critical Blockers Only**: Unlike generic accessibility scanners, EchoCheck focuses on issues that completely prevent disabled users from completing actions.

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [TypeScript Interfaces](#typescript-interfaces)
- [Core Functions](#core-functions)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)
- [Development](#development)
- [Critical vs. Serious Issues](#critical-vs-serious-issues)

## Overview

EchoCheck is a specialized accessibility auditing tool designed to identify "Critical Blockers"—accessibility violations that completely prevent disabled users from accessing or using a website's functionality.

### Why EchoCheck?

- **Focused Scope**: Only reports `critical` and `serious` violations (true blockers)
- **Human-Centered Language**: Uses the "Human Impact Translator" to explain issues in plain English
- **User-Centric**: Shows what disabled users actually experience, not just technical violations
- **Server-Side Auditing**: Bypasses CORS by fetching and auditing from the server
- **WCAG-Aligned**: Built on industry-standard axe-core engine
- **Type-Safe**: Full TypeScript support with detailed interfaces

## Tech Stack

### Frontend
- **Next.js 14+**: React framework with built-in API routes
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Rapid UI development with accessibility focus
- **React Hooks**: State management for audit results

### Backend
- **Next.js API Routes**: Serverless endpoints for auditing
- **axe-core**: Industry-standard accessibility testing engine (used by Chrome Lighthouse)
- **jsdom**: Virtual DOM environment for server-side auditing

### Why This Stack?

| Component | Reason |
|-----------|--------|
| **Next.js** | Provides API routes out of the box, solving CORS issues that prevent browser-based auditing |
| **TypeScript** | A11y data is deeply nested; type safety prevents errors in complex violation mappings |
| **axe-core** | Industry standard, maintained by Deque, powers Chrome Lighthouse |
| **jsdom** | Simulates browser environment server-side without spinning up a full browser (faster, cheaper) |
| **Tailwind CSS** | Build accessible UIs rapidly with high-contrast utilities |

## Architecture

```
echocheck/
├── src/
│   ├── app/
│   │   ├── api/audit/route.ts      # POST /api/audit endpoint
│   │   └── page.tsx                # Main UI page
│   ├── components/
│   │   └── AuditForm.tsx           # Audit UI component
│   ├── services/
│   │   └── auditService.ts         # Core audit logic
│   ├── types/
│   │   └── audit.ts                # TypeScript interfaces
│   └── layout.tsx
├── package.json
└── README.md
```

## TypeScript Interfaces

### A11yFinding

Represents a single accessibility violation:

```typescript
interface A11yFinding {
  id: string;                    // Rule ID (e.g., "color-contrast")
  element: string;               // CSS selector or element description
  problem: string;               // Description of the problem
  fix: string;                   // Suggested fix
  impactScore: number;           // 0-1 scale (1 = most severe)
  impact: "critical" | "serious"; // WCAG impact level
  userImpact: string;            // Why this matters for disabled users
  html?: string;                 // HTML snippet
  occurrences: number;           // How many times this issue appears
}
```

### AuditResult

Complete audit results with metrics:

```typescript
interface AuditResult {
  url: string;                   // Audited URL
  timestamp: string;             // ISO timestamp
  findings: A11yFinding[];        // Array of violations
  criticalCount: number;         // Number of critical issues
  seriousCount: number;          // Number of serious issues
  score: number;                 // Accessibility score (0-100)
  summary: string;               // Human-readable summary
}
```

### AuditOptions

Configuration for running an audit:

```typescript
interface AuditOptions {
  url?: string;                  // URL to audit
  html?: string;                 // HTML string to audit
  wcagLevel?: "A" | "AA" | "AAA"; // WCAG compliance level
  timeout?: number;              // Timeout in milliseconds
}
```

## Core Functions

### `auditAccessibility(options: AuditOptions): Promise<AuditResult>`

Main function for running an accessibility audit.

**Parameters:**
- `options.url`: Website URL to audit (optional if `html` provided)
- `options.html`: HTML string to audit (optional if `url` provided)
- `options.timeout`: Request timeout in ms (default: 10000)

**Returns:** Promise resolving to `AuditResult`

**Example:**
```typescript
import { auditAccessibility } from '@/services/auditService';

// Audit a URL
const result = await auditAccessibility({
  url: 'https://example.com',
  timeout: 10000
});

// Audit HTML string
const htmlResult = await auditAccessibility({
  html: '<html><body><button>Click</button></body></html>'
});
```

### `auditMultiplePages(urls: string[]): Promise<AuditResult[]>`

Batch audit multiple URLs in parallel.

**Example:**
```typescript
const results = await auditMultiplePages([
  'https://example.com',
  'https://example.com/about',
  'https://example.com/contact'
]);
```

## API Endpoints

### POST /api/audit

Runs an accessibility audit and returns results.

**Request:**
```json
{
  "url": "https://example.com",
  "timeout": 10000
}
```

Or with HTML:
```json
{
  "html": "<html><body>...</body></html>"
}
```

**Response:**
```json
{
  "url": "https://example.com",
  "timestamp": "2025-01-02T10:30:00Z",
  "findings": [
    {
      "id": "color-contrast",
      "element": "button.cta",
      "problem": "Insufficient color contrast...",
      "fix": "Increase contrast ratio to 4.5:1...",
      "impactScore": 1.0,
      "impact": "critical",
      "userImpact": "Low contrast text is unreadable for users with low vision...",
      "occurrences": 2
    }
  ],
  "criticalCount": 1,
  "seriousCount": 0,
  "score": 90,
  "summary": "⚠ Found 1 critical blocker(s) preventing access for disabled users."
}
```

### GET /api/audit

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "service": "EchoCheck Accessibility Audit API",
  "version": "1.0.0"
}
```

## Usage Examples

### 1. Audit a Website

```typescript
// In server component or API route
import { auditAccessibility } from '@/services/auditService';

const result = await auditAccessibility({
  url: 'https://mysite.com',
  timeout: 15000
});

console.log(`Found ${result.criticalCount} critical issues`);
result.findings.forEach(finding => {
  console.log(`- [${finding.impact}] ${finding.problem}`);
  console.log(`  Element: ${finding.element}`);
  console.log(`  Fix: ${finding.fix}`);
});
```

### 2. Use the Web API

```typescript
// In client-side code
const response = await fetch('/api/audit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://example.com' })
});

const result = await response.json();
console.log(`Score: ${result.score}`);
```

### 3. Audit HTML Content

```typescript
const html = `
  <html>
    <head><title>Test</title></head>
    <body>
      <img src="photo.jpg" />
      <button>Submit</button>
    </body>
  </html>
`;

const result = await auditAccessibility({ html });
```

### 4. Batch Auditing

```typescript
import { auditMultiplePages } from '@/services/auditService';

const pages = [
  'https://example.com',
  'https://example.com/about',
  'https://example.com/contact'
];

const results = await auditMultiplePages(pages);

// Aggregate results
const totalCritical = results.reduce((sum, r) => sum + r.criticalCount, 0);
console.log(`Total critical issues across all pages: ${totalCritical}`);
```

## Development

### Installation

```bash
npm install
```

### Running the Dev Server

```bash
npm run dev
```

Visit `http://localhost:3000` to use the audit UI.

### Building for Production

```bash
npm run build
npm run start
```

### TypeScript Type Checking

```bash
npm run lint
```

## Critical vs. Serious Issues

EchoCheck focuses on violations that truly **prevent** disabled users from accessing content:

### Critical Violations (100% Blocking)
- **Color Contrast**: Text is completely unreadable
- **Missing Alt Text**: Images are completely inaccessible
- **Form Field Labels Missing**: Users can't identify form fields
- **Button/Link Names Missing**: Navigation is impossible
- **Missing Landmark**: Document structure is broken

**Impact Score:** 1.0

### Serious Violations (90% Blocking)
- **Improper Heading Hierarchy**: Document outline is confusing
- **List Structure Errors**: Content relationships are unclear
- **Missing Form Validation**: Users can't correct errors

**Impact Score:** 0.75

### Ignored Violations
- Minor contrast issues (e.g., 4.2:1 vs 4.5:1)
- Redundant alt text
- Minor ARIA enhancements
- Best practice suggestions

## Scoring System

```
Score = 100 - (critical_count × 10) - (serious_count × 5)

Examples:
- 0 issues = Score 100 ✓
- 1 critical = Score 90
- 1 critical + 2 serious = Score 80
- 5 critical = Score 50
```

## Key Differences from Generic Tools

| Feature | EchoCheck | Generic Scanners |
|---------|-----------|------------------|
| **Focus** | Critical blockers only | All violations (100+) |
| **Results** | 2-5 actionable issues | 50+ issues (noise) |
| **Impact Explanation** | Why it matters for users | Technical rules |
| **Server-Side** | Bypasses CORS, audits anything | Limited by CORS |
| **Actionable** | Yes, clear fixes | Often unclear how to fix |

---

**Made with ♿ for accessibility**
