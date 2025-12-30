"use client";

import React, { useState } from "react";
import { A11yFinding } from "@/types/audit";
import {
  translateToHumanImpact,
  getConcreteExample,
  getRealWorldConsequence,
  getAffectedUsers,
} from "@/utils/humanImpactTranslator";

interface ActionCardsProps {
  findings: A11yFinding[];
  onSortChange?: (sortBy: "severity" | "frequency") => void;
}

/**
 * ActionCards Component
 * Displays accessibility findings as expandable cards
 * Each card explains the issue in layman's terms with clear fix instructions
 * Fully accessible with semantic HTML, keyboard navigation, and ARIA labels
 */
export function ActionCards({ findings, onSortChange }: ActionCardsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"severity" | "frequency">("severity");

  // Sort findings
  const sortedFindings = [...findings].sort((a, b) => {
    if (sortBy === "severity") {
      return b.impactScore - a.impactScore;
    }
    return b.occurrences - a.occurrences;
  });

  const handleToggle = (id: string, index: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSortChange = (newSort: "severity" | "frequency") => {
    setSortBy(newSort);
    onSortChange?.(newSort);
  };

  if (findings.length === 0) {
    return (
      <section
        className="rounded-lg border-2 border-green-700 bg-green-50 p-8 text-center"
        aria-labelledby="no-issues-title"
      >
        <h2 id="no-issues-title" className="text-2xl font-bold text-green-900">
          ✓ No Critical or Serious Issues Found!
        </h2>
        <p className="mt-3 text-green-800">
          This page is fully accessible to users with disabilities.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="action-cards-title">
      <h2 id="action-cards-title" className="mb-4 text-2xl font-bold text-gray-900">
        Issues to Fix
      </h2>

      {/* Sorting Controls */}
      <div
        className="mb-6 flex flex-col gap-3 rounded-lg border-2 border-gray-300 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between"
        role="group"
        aria-labelledby="sort-label"
      >
        <label id="sort-label" className="font-semibold text-gray-900">
          Sort by:
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => handleSortChange("severity")}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors border-2 ${
              sortBy === "severity"
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-400 bg-white text-gray-900 hover:border-gray-900"
            }`}
            aria-pressed={sortBy === "severity"}
          >
            Most Severe
          </button>
          <button
            onClick={() => handleSortChange("frequency")}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors border-2 ${
              sortBy === "frequency"
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-400 bg-white text-gray-900 hover:border-gray-900"
            }`}
            aria-pressed={sortBy === "frequency"}
          >
            Most Frequent
          </button>
        </div>
      </div>

      {/* Action Cards List */}
      <div className="space-y-4">
        {sortedFindings.map((finding, index) => {
          const uniqueId = `finding-${finding.id}-${index}`;
          const isExpanded = expandedId === uniqueId;
          const isCritical = finding.impact === "critical";

          return (
            <article
              key={uniqueId}
              className={`rounded-lg border-2 transition-all ${
                isCritical
                  ? "border-red-700 bg-red-50"
                  : "border-yellow-700 bg-yellow-50"
              }`}
            >
              {/* Card Header (Always Visible) */}
              <button
                onClick={() => handleToggle(uniqueId, index)}
                className={`w-full px-6 py-4 text-left hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isCritical
                    ? "hover:bg-red-100 focus:ring-red-700"
                    : "hover:bg-yellow-100 focus:ring-yellow-700"
                }`}
                aria-expanded={isExpanded}
                aria-controls={`finding-details-${uniqueId}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    {/* Impact Badge */}
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                          isCritical
                            ? "bg-red-700 text-white"
                            : "bg-yellow-700 text-white"
                        }`}
                      >
                        {finding.impact}
                      </span>
                      {finding.occurrences > 1 && (
                        <span className="text-sm font-semibold text-gray-700">
                          ({finding.occurrences} occurrences)
                        </span>
                      )}
                    </div>

                    {/* Problem Title */}
                    <h3
                      className={`text-lg font-bold ${
                        isCritical ? "text-red-900" : "text-yellow-900"
                      }`}
                    >
                      {finding.problem}
                    </h3>

                    {/* User Impact Summary */}
                    <p className={`mt-2 text-sm ${
                        isCritical ? "text-red-800" : "text-yellow-800"
                      }`}>
                      {finding.userImpact.substring(0, 100)}
                      {finding.userImpact.length > 100 ? "..." : ""}
                    </p>
                  </div>

                  {/* Expand Icon */}
                  <span
                    className="mt-1 flex-shrink-0 text-2xl"
                    aria-hidden="true"
                  >
                    {isExpanded ? "−" : "+"}
                  </span>
                </div>
              </button>

              {/* Card Details (Expandable) */}
              {isExpanded && (() => {
                const humanImpact = translateToHumanImpact(finding.id);
                const concreteExample = getConcreteExample(finding.id);
                const consequence = getRealWorldConsequence(finding.id);
                const affectedUsers = getAffectedUsers(finding.id);
                
                return (
                <div
                  id={`finding-details-${uniqueId}`}
                  className={`border-t-2 px-6 py-4 ${
                    isCritical ? "border-red-700" : "border-yellow-700"
                  }`}
                >
                  {/* The Human Experience */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <span aria-hidden="true">👤</span>
                      The Human Experience:
                    </h4>
                    <p className="text-gray-800 leading-relaxed italic">
                      {finding.userImpact}
                    </p>
                  </div>

                  {/* Concrete Example */}
                  <div className="mb-6 rounded-lg border-2 border-purple-300 bg-purple-50 p-4">
                    <h4 className="font-bold text-purple-900 mb-2">
                      Real-World Example:
                    </h4>
                    <p className="text-purple-900 text-sm leading-relaxed">
                      {concreteExample}
                    </p>
                  </div>

                  {/* Who's Affected */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Who's Affected:
                    </h4>
                    <ul className="space-y-2">
                      {affectedUsers.map((user, idx) => (
                        <li key={idx} className="flex gap-2 text-sm text-gray-700">
                          <span className="text-gray-900">•</span>
                          <span>{user}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Real-World Consequence */}
                  <div className="mb-6 rounded-lg border-2 border-orange-300 bg-orange-50 p-4">
                    <h4 className="font-bold text-orange-900 mb-2">
                      What Happens:
                    </h4>
                    <p className="text-orange-900 text-sm leading-relaxed">
                      {consequence}
                    </p>
                  </div>

                  {/* How to Fix */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-2">
                      How to Fix It:
                    </h4>
                    <p className={`p-4 rounded-lg ${
                      isCritical
                        ? "bg-red-100 text-red-900"
                        : "bg-yellow-100 text-yellow-900"
                    } font-semibold`}>
                      {finding.fix}
                    </p>
                  </div>

                  {/* Element Reference */}
                  {finding.html && (
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-900 mb-2">
                        Affected Element:
                      </h4>
                      <code className="block overflow-x-auto rounded-lg bg-gray-100 p-3 text-xs text-gray-800 font-mono">
                        {finding.html}
                      </code>
                    </div>
                  )}

                  {/* Element Selector */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Selector:
                    </h4>
                    <code className="block rounded-lg bg-gray-100 p-3 text-xs text-gray-800 font-mono break-all">
                      {finding.element}
                    </code>
                  </div>

                  {/* Technical Reference */}
                  <div className="rounded-lg border-2 border-gray-300 bg-gray-50 p-4">
                    <h4 className="font-bold text-gray-900 mb-2">
                      Technical Details:
                    </h4>
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Rule ID:</strong> {finding.id}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Impact Score:</strong>{" "}
                      {(finding.impactScore * 100).toFixed(0)}% severity
                    </p>
                  </div>

                  {/* WCAG Reference */}
                  <div className="mt-4 rounded-lg border-2 border-blue-300 bg-blue-50 p-4">
                    <p className="text-sm font-semibold text-blue-900">
                      💡 Tip: This follows WCAG 2.1 accessibility guidelines.
                      Fixing this helps{" "}
                      <strong>all users</strong>, not just people with
                      disabilities.
                    </p>
                  </div>
                </div>
                );
              })()}
            </article>
          );
        })}
      </div>
    </section>
  );
}
