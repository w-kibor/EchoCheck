"use client";

import React, { useState } from "react";

interface UrlInputProps {
  onAudit: (url: string) => Promise<void>;
  isLoading: boolean;
}

/**
 * UrlInput Component
 * Provides a clean, accessible interface for users to enter a website URL
 * Validates and provides helpful feedback
 */
export function UrlInput({ onAudit, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateUrl = (urlString: string): boolean => {
    try {
      new URL(urlString.startsWith("http") ? urlString : `https://${urlString}`);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("Please enter a website URL");
      return;
    }

    if (!validateUrl(url)) {
      setError("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    try {
      const fullUrl = url.startsWith("http") ? url : `https://${url}`;
      await onAudit(fullUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to audit website"
      );
    }
  };

  return (
    <section
      className="mb-8 rounded-lg border-2 border-gray-900 bg-white p-6 shadow-lg"
      aria-labelledby="url-input-title"
    >
      <h2 id="url-input-title" className="mb-2 text-2xl font-bold text-gray-900">
        Audit a Website
      </h2>
      <p className="mb-6 text-gray-700">
        Enter the URL of a website and we'll scan it for accessibility issues
        that block disabled users from using it.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="url-input"
            className="mb-2 block text-sm font-semibold text-gray-900"
          >
            Website URL{" "}
            <span className="text-red-700" aria-label="required">
              *
            </span>
          </label>

          <input
            type="url"
            id="url-input"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError("");
            }}
            placeholder="example.com or https://example.com"
            className="w-full rounded-lg border-2 border-gray-300 px-4 py-3 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400"
            aria-describedby="url-help"
          />

          <p
            id="url-help"
            className="mt-2 text-xs text-gray-600"
          >
            Enter the full website address. We'll fetch it from the server and
            audit the HTML for accessibility issues.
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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="w-full rounded-lg border-2 border-gray-900 bg-gray-900 px-6 py-3 font-bold text-white transition-colors hover:bg-black disabled:bg-gray-500 disabled:border-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          aria-busy={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                aria-hidden="true"
              ></span>
              Auditing Website...
            </span>
          ) : (
            "Start Website Audit"
          )}
        </button>
      </form>

      {/* Tips Section */}
      <div className="mt-6 border-t-2 border-gray-300 pt-4">
        <h3 className="mb-3 font-semibold text-gray-900">Tips:</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>Make sure the website is publicly accessible</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>The audit may take 10-30 seconds depending on page size</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>Only the HTML structure is audited, not JavaScript interactions</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gray-900">•</span>
            <span>This tool tests server-side, so no browser extensions are needed</span>
          </li>
        </ul>
      </div>

      {/* Security Note */}
      <div className="mt-4 rounded-lg border-2 border-blue-300 bg-blue-50 p-4">
        <p className="text-sm text-blue-900">
          <strong>Privacy:</strong> We fetch and audit the website, but don't
          store your data or the audit results.
        </p>
      </div>
    </section>
  );
}
