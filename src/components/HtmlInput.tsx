"use client";

import React, { useState } from "react";

interface HtmlInputProps {
  onAudit: (html: string) => Promise<void>;
  isLoading: boolean;
}

/**
 * HtmlInput Component
 * Provides a clean, accessible interface for users to paste HTML
 * Includes helpful placeholders and validation feedback
 */
export function HtmlInput({ onAudit, isLoading }: HtmlInputProps) {
  const [html, setHtml] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!html.trim()) {
      setError("Please paste HTML content to audit");
      return;
    }

    try {
      await onAudit(html);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to audit HTML"
      );
    }
  };

  return (
    <section
      className="mb-8 rounded-lg border-2 border-gray-900 bg-white p-6 shadow-lg"
      aria-labelledby="html-input-title"
    >
      <h2 id="html-input-title" className="mb-2 text-2xl font-bold text-gray-900">
        Paste HTML to Audit
      </h2>
      <p className="mb-6 text-gray-700">
        Paste your HTML code below and we'll scan it for accessibility issues
        that block disabled users.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="html-textarea"
            className="mb-2 block text-sm font-semibold text-gray-900"
          >
            HTML Code{" "}
            <span className="text-red-700" aria-label="required">
              *
            </span>
          </label>

          <textarea
            id="html-textarea"
            value={html}
            onChange={(e) => {
              setHtml(e.target.value);
              setError("");
            }}
            placeholder={`<html>
  <body>
    <h1>My Website</h1>
    <button>Click me</button>
  </body>
</html>`}
            className="w-full rounded-lg border-2 border-gray-300 p-4 font-mono text-sm focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
            rows={10}
            aria-describedby="html-help"
            spellCheck="false"
          />

          <p
            id="html-help"
            className="mt-2 text-xs text-gray-600"
          >
            Paste the complete HTML code you want to check. Include the html, head,
            and body tags.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div
            className="mb-4 rounded-lg border-2 border-red-700 bg-red-50 p-4"
            role="alert"
            aria-live="assertive"
          >
            <p className="font-semibold text-red-900">Error</p>
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Character Count */}
        <div className="mb-4 text-sm text-gray-600">
          {html.length} characters
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !html.trim()}
          className="w-full rounded-lg border-2 border-gray-900 bg-gray-900 px-6 py-3 font-bold text-white transition-colors hover:bg-black disabled:bg-gray-500 disabled:border-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          aria-busy={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                aria-hidden="true"
              ></span>
              Auditing...
            </span>
          ) : (
            "Start Accessibility Audit"
          )}
        </button>
      </form>

      {/* Tips Section */}
      <div className="mt-6 border-t-2 border-gray-300 pt-4">
        <h3 className="mb-3 font-semibold text-gray-900">Tips:</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>Include all semantic HTML tags (proper headings, lists, etc.)</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>Check for missing alt text on images</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>Ensure form inputs have labels</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>Verify color contrast is sufficient</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
