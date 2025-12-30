/**
 * EchoCheck - Accessibility Audit Service
 * Server-side service for running axe-core audits on URLs or HTML strings
 */

import { JSDOM } from "jsdom";
import axe from "axe-core";
import {
  A11yFinding,
  AuditResult,
  AuditOptions,
  IMPACT_SCORE_MAP,
  ACCESSIBILITY_IMPACT_DESCRIPTIONS,
} from "@/types/audit";
import { translateToHumanImpact } from "@/utils/humanImpactTranslator";

/**
 * Maps an axe-core violation result to our custom A11yFinding format
 * Only processes 'critical' and 'serious' impact violations (true blockers)
 * Uses Human Impact Translator to provide user-centered explanations
 */
function mapViolationToFinding(violation: any): A11yFinding[] {
  // Only include critical and serious violations (true blockers)
  if (!["critical", "serious"].includes(violation.impact)) {
    return [];
  }

  // Get human-centered impact description
  const humanImpact = translateToHumanImpact(violation.id);

  // Group findings by node (multiple nodes can have the same violation type)
  return violation.nodes.map((node: any) => ({
    id: violation.id,
    element: node.target?.[0] || "unknown element",
    problem: violation.description || violation.help,
    fix: violation.helpUrl
      ? `See: ${violation.helpUrl}`
      : "Refer to WCAG guidelines for this issue",
    impactScore: IMPACT_SCORE_MAP[violation.impact] || 0.5,
    impact: violation.impact as "critical" | "serious",
    userImpact: humanImpact.userExperience,
    html: node.html || undefined,
    occurrences: 1, // Will be aggregated later if needed
  }));
}

/**
 * Fetches HTML from a URL using the server
 * This bypasses CORS issues that occur in the browser
 */
async function fetchHtmlFromUrl(url: string, timeout: number = 10000): Promise<string> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.text();
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Runs an accessibility audit on HTML content using axe-core
 * Filters results to show only critical and serious violations
 */
async function runAccessibilityAudit(
  html: string,
  url: string = "audit-source"
): Promise<AuditResult> {
  try {
    // Create a virtual DOM environment
    const dom = new JSDOM(html, {
      url: url.startsWith("http") ? url : `https://${url}`,
      runScripts: "outside-only",
    });

    const { window } = dom;

    // Inject axe-core into the virtual DOM
    window.eval(axe.source);

    // Run axe audit on the virtual DOM
    const results = await new Promise<any>((resolve, reject) => {
      (window as any).axe.run((error: any, results: any) => {
        if (error) reject(error);
        else resolve(results);
      });
    });

    // Map and filter violations to critical/serious only
    const findings: A11yFinding[] = results.violations
      .flatMap((violation: any) => mapViolationToFinding(violation))
      .sort((a: A11yFinding, b: A11yFinding) => b.impactScore - a.impactScore);

    // Calculate metrics
    const criticalCount = findings.filter((f) => f.impact === "critical").length;
    const seriousCount = findings.filter((f) => f.impact === "serious").length;
    const totalIssues = criticalCount + seriousCount;

    // Calculate accessibility score (100 - penalty for each violation)
    // Critical issues: 10 points each, Serious: 5 points each
    const score = Math.max(0, 100 - criticalCount * 10 - seriousCount * 5);

    // Generate summary
    let summary = "";
    if (totalIssues === 0) {
      summary = "✓ No critical or serious accessibility issues found!";
    } else if (criticalCount > 0) {
      summary = `⚠ Found ${criticalCount} critical blocker(s) preventing access for disabled users.`;
    } else {
      summary = `⚠ Found ${seriousCount} serious issue(s) affecting accessibility.`;
    }

    return {
      url,
      timestamp: new Date().toISOString(),
      findings,
      criticalCount,
      seriousCount,
      score,
      summary,
    };
  } catch (error) {
    // Return empty audit result on error
    console.error("Audit error:", error);
    return {
      url,
      timestamp: new Date().toISOString(),
      findings: [],
      criticalCount: 0,
      seriousCount: 0,
      score: 0,
      summary: `Error running audit: ${error instanceof Error ? error.message : "Unknown error"}`,
    };
  }
}

/**
 * Main audit function that handles both URLs and HTML strings
 * This is the primary entry point for accessibility auditing
 */
export async function auditAccessibility(
  options: AuditOptions
): Promise<AuditResult> {
  // Validate input
  if (!options.url && !options.html) {
    throw new Error("Either url or html must be provided");
  }

  let html: string;
  let url: string;

  // Fetch HTML from URL or use provided HTML
  if (options.url) {
    try {
      html = await fetchHtmlFromUrl(options.url, options.timeout || 10000);
      url = options.url;
    } catch (error) {
      return {
        url: options.url || "unknown",
        timestamp: new Date().toISOString(),
        findings: [],
        criticalCount: 0,
        seriousCount: 0,
        score: 0,
        summary: `Failed to fetch URL: ${error instanceof Error ? error.message : "Unknown error"}`,
      };
    }
  } else {
    html = options.html!;
    url = "provided-html";
  }

  // Run the accessibility audit
  return runAccessibilityAudit(html, url);
}

/**
 * Batch audit function for multiple URLs
 */
export async function auditMultiplePages(
  urls: string[],
  options?: Omit<AuditOptions, "url" | "html">
): Promise<AuditResult[]> {
  return Promise.all(
    urls.map((url) =>
      auditAccessibility({
        url,
        ...options,
      })
    )
  );
}
