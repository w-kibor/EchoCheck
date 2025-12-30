"use client";

import React from "react";

interface SeverityHeaderProps {
  criticalCount: number;
  seriousCount: number;
  score: number;
  summary: string;
}

/**
 * SeverityHeader Component
 * Displays a high-contrast summary of audit results with accessible structure
 * Uses semantic HTML and aria-labels for full accessibility
 */
export function SeverityHeader({
  criticalCount,
  seriousCount,
  score,
  summary,
}: SeverityHeaderProps) {
  // Determine overall status
  const hasIssues = criticalCount > 0 || seriousCount > 0;
  const hasCritical = criticalCount > 0;

  return (
    <section
      className="mb-8 rounded-lg border-2 border-gray-900 bg-white p-6 shadow-lg"
      aria-labelledby="severity-header-title"
    >
      <h2 id="severity-header-title" className="sr-only">
        Audit Results Summary
      </h2>

      {/* Summary Message */}
      <div
        className={`mb-6 rounded-lg border-l-4 p-4 ${
          hasCritical
            ? "border-red-700 bg-red-50"
            : hasIssues
              ? "border-yellow-700 bg-yellow-50"
              : "border-green-700 bg-green-50"
        }`}
        role="status"
        aria-live="polite"
      >
        <p
          className={`text-lg font-bold ${
            hasCritical
              ? "text-red-900"
              : hasIssues
                ? "text-yellow-900"
                : "text-green-900"
          }`}
        >
          {summary}
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Critical Count */}
        <div
          className="rounded-lg border-2 border-red-700 bg-red-50 p-4 text-center"
          aria-label={`Critical blockers: ${criticalCount}`}
        >
          <p className="text-4xl font-bold text-red-700">{criticalCount}</p>
          <p className="mt-2 text-sm font-semibold text-red-900">
            Critical Blockers
          </p>
          <p className="mt-1 text-xs text-red-800">
            Prevent all access
          </p>
        </div>

        {/* Serious Count */}
        <div
          className="rounded-lg border-2 border-yellow-700 bg-yellow-50 p-4 text-center"
          aria-label={`Serious issues: ${seriousCount}`}
        >
          <p className="text-4xl font-bold text-yellow-700">{seriousCount}</p>
          <p className="mt-2 text-sm font-semibold text-yellow-900">
            Serious Issues
          </p>
          <p className="mt-1 text-xs text-yellow-800">
            Severely impair access
          </p>
        </div>

        {/* Accessibility Score */}
        <div
          className={`rounded-lg border-2 p-4 text-center ${
            score >= 80
              ? "border-green-700 bg-green-50"
              : score >= 50
                ? "border-yellow-700 bg-yellow-50"
                : "border-red-700 bg-red-50"
          }`}
          aria-label={`Accessibility score: ${score} out of 100`}
        >
          <p
            className={`text-4xl font-bold ${
              score >= 80
                ? "text-green-700"
                : score >= 50
                  ? "text-yellow-700"
                  : "text-red-700"
            }`}
          >
            {score}
          </p>
          <p className="mt-2 text-sm font-semibold text-gray-900">
            A11y Score
          </p>
          <p className="mt-1 text-xs text-gray-700">out of 100</p>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 border-t-2 border-gray-300 pt-4">
        <p className="mb-3 text-sm font-semibold text-gray-900">What this means:</p>
        <ul className="space-y-2 text-sm text-gray-800">
          <li className="flex items-start gap-3">
            <span className="mt-1 block h-3 w-3 flex-shrink-0 bg-red-700"></span>
            <span>
              <strong>Critical Blockers:</strong> Disabled users cannot access
              this feature at all
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 block h-3 w-3 flex-shrink-0 bg-yellow-700"></span>
            <span>
              <strong>Serious Issues:</strong> Disabled users have significant
              difficulty accessing this
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 block h-3 w-3 flex-shrink-0 bg-green-700"></span>
            <span>
              <strong>Score:</strong> Higher is better (100 = fully accessible)
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
