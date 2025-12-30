/**
 * EchoCheck - Accessibility Audit Types
 * Defines interfaces for A11y audit results and critical blockers
 */

/**
 * Represents a single accessibility violation finding
 * Maps axe-core violations to a simplified structure focusing on critical blockers
 */
export interface A11yFinding {
  /** Unique identifier for the violation rule (e.g., "color-contrast") */
  id: string;
  
  /** HTML element that violates the accessibility rule (CSS selector or element description) */
  element: string;
  
  /** Description of the accessibility problem */
  problem: string;
  
  /** Suggested fix for the problem */
  fix: string;
  
  /** Impact score (0-1 scale, 1 being most severe) */
  impactScore: number;
  
  /** WCAG Impact level: "critical" or "serious" */
  impact: "critical" | "serious";
  
  /** User-friendly description of why this matters for disabled users */
  userImpact: string;
  
  /** Related HTML code snippet */
  html?: string;
  
  /** Number of occurrences of this issue */
  occurrences: number;
}

/**
 * Audit result containing all critical and serious violations
 */
export interface AuditResult {
  /** URL or source that was audited */
  url: string;
  
  /** Timestamp when audit was performed */
  timestamp: string;
  
  /** Array of critical/serious findings */
  findings: A11yFinding[];
  
  /** Total number of critical blockers found */
  criticalCount: number;
  
  /** Total number of serious issues found */
  seriousCount: number;
  
  /** Overall accessibility score (0-100, 100 being perfect) */
  score: number;
  
  /** Summary of audit results */
  summary: string;
}

/**
 * Options for running an accessibility audit
 */
export interface AuditOptions {
  /** URL to audit (if not providing html) */
  url?: string;
  
  /** HTML string to audit (if not providing url) */
  html?: string;
  
  /** Include WCAG 2.1 standard information */
  wcagLevel?: "A" | "AA" | "AAA";
  
  /** Timeout for audit in milliseconds */
  timeout?: number;
}

/**
 * Impact mapping for axe-core violations
 * axe-core uses: "minor", "moderate", "serious", "critical"
 * We only care about "critical" and "serious" as blockers
 */
export const IMPACT_SCORE_MAP: Record<string, number> = {
  critical: 1.0,
  serious: 0.75,
};

/**
 * Map of common accessibility rules to user-friendly explanations
 */
export const ACCESSIBILITY_IMPACT_DESCRIPTIONS: Record<string, string> = {
  "color-contrast":
    "Low contrast text is unreadable for users with low vision. They won't be able to read essential information.",
  "missing-alt-text":
    "Images without alt text exclude blind and low-vision users entirely. They cannot understand the visual content.",
  "form-field-missing-label":
    "Form fields without labels confuse screen reader users. They won't know what data to enter.",
  "missing-form-field":
    "Missing form validation prevents users with disabilities from correcting errors. They're locked out of completing actions.",
  "button-name":
    "Buttons without accessible names are unidentifiable to screen reader users. They can't navigate or use the interface.",
  "link-name":
    "Links without descriptive text are meaningless to screen reader users. They can't navigate the site.",
  "heading-order":
    "Incorrect heading hierarchy breaks the document structure. Users with cognitive disabilities can't understand the page organization.",
  "image-alt":
    "Missing image descriptions exclude blind users and prevent them from accessing visual information.",
  "list-item":
    "Improper list structure confuses screen reader users about content relationships.",
  "landmark-main":
    "Missing main landmark makes navigation impossible for keyboard and screen reader users.",
};
