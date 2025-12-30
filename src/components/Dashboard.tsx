"use client";

import React, { useState } from "react";
import { AuditResult, AuditOptions } from "@/types/audit";
import { HtmlInput } from "./HtmlInput";
import { SeverityHeader } from "./SeverityHeader";
import { ActionCards } from "./ActionCards";
import { UrlInput } from "./UrlInput";

type InputMode = "html" | "url";

/**
 * Dashboard Component
 * Main orchestrator for the EchoCheck accessibility audit interface
 * Fully accessible with semantic HTML, ARIA labels, and keyboard navigation
 */
export default function Dashboard() {
  const [inputMode, setInputMode] = useState<InputMode>("html");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");

  const handleAudit = async (options: AuditOptions) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(options),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setResult(data);

      // Announce result to screen readers
      const summary = data.findings.length === 0
        ? "No critical or serious issues found"
        : `Found ${data.criticalCount} critical and ${data.seriousCount} serious issues`;
      
      const announcement = document.createElement("div");
      announcement.setAttribute("role", "status");
      announcement.setAttribute("aria-live", "polite");
      announcement.className = "sr-only";
      announcement.textContent = `Audit complete. ${summary}`;
      document.body.appendChild(announcement);
      setTimeout(() => announcement.remove(), 1000);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to run audit";
      setError(errorMessage);
      
      // Announce error to screen readers
      const announcement = document.createElement("div");
      announcement.setAttribute("role", "alert");
      announcement.className = "sr-only";
      announcement.textContent = `Error: ${errorMessage}`;
      document.body.appendChild(announcement);
      setTimeout(() => announcement.remove(), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleHtmlAudit = async (html: string) => {
    await handleAudit({ html });
  };

  const handleUrlAudit = async (url: string) => {
    await handleAudit({ url });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Skip Link */}
        <a
          href="#main-content"
          className="absolute left-0 top-0 -translate-x-full rounded bg-gray-900 px-4 py-2 text-white focus:translate-x-0"
        >
          Skip to main content
        </a>

        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-2 flex items-center justify-center gap-2">
            <span className="text-4xl" aria-hidden="true">
              ♿
            </span>
            <h1 className="text-4xl font-bold text-gray-900">EchoCheck</h1>
          </div>
          <p className="text-lg text-gray-700">
            Accessibility Auditing Tool for Critical Blockers
          </p>
          <p className="mt-2 text-sm text-gray-600">
            Identify issues that prevent disabled users from accessing your website
          </p>
        </header>

        {/* Main Content */}
        <main id="main-content" className="space-y-8">
          {/* Input Mode Selector */}
          <nav
            className="flex gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 p-2"
            role="tablist"
            aria-label="Audit input method"
          >
            <button
              role="tab"
              aria-selected={inputMode === "html"}
              onClick={() => setInputMode("html")}
              className={`flex-1 rounded-lg px-4 py-2 font-semibold transition-colors border-2 ${
                inputMode === "html"
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-transparent bg-transparent text-gray-900 hover:bg-white"
              }`}
            >
              HTML Snippet
            </button>
            <button
              role="tab"
              aria-selected={inputMode === "url"}
              onClick={() => setInputMode("url")}
              className={`flex-1 rounded-lg px-4 py-2 font-semibold transition-colors border-2 ${
                inputMode === "url"
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-transparent bg-transparent text-gray-900 hover:bg-white"
              }`}
            >
              Website URL
            </button>
          </nav>

          {/* Input Section */}
          {inputMode === "html" ? (
            <HtmlInput onAudit={handleHtmlAudit} isLoading={loading} />
          ) : (
            <UrlInput onAudit={handleUrlAudit} isLoading={loading} />
          )}

          {/* Error Display */}
          {error && (
            <div
              className="rounded-lg border-2 border-red-700 bg-red-50 p-6"
              role="alert"
              aria-live="assertive"
            >
              <h2 className="mb-2 text-lg font-bold text-red-900">Audit Error</h2>
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Results Section */}
          {result && (
            <div className="space-y-8">
              <SeverityHeader
                criticalCount={result.criticalCount}
                seriousCount={result.seriousCount}
                score={result.score}
                summary={result.summary}
              />
              <ActionCards findings={result.findings} />

              {/* Results Metadata */}
              <div className="rounded-lg border-2 border-gray-300 bg-gray-50 p-4 text-sm text-gray-600">
                <p>
                  Audited:{" "}
                  <time dateTime={result.timestamp}>
                    {new Date(result.timestamp).toLocaleString()}
                  </time>
                </p>
                {result.url && <p>URL: {result.url}</p>}
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-12 border-t-2 border-gray-300 pt-6 text-center text-sm text-gray-600">
          <p>
            Made with ♿ for accessibility | Built with Next.js + axe-core +
            jsdom
          </p>
          <p className="mt-2">
            EchoCheck focuses on critical blockers that prevent disabled users
            from completing actions.
          </p>
        </footer>
      </div>
    </div>
  );
}
