"use client";

import { useState } from "react";
import { AuditResult } from "@/types/audit";

export default function AuditForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to run audit"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">EchoCheck</h1>
          <p className="text-lg text-gray-700">
            Accessibility Auditing Tool for Critical Blockers
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-lg p-6 mb-8"
        >
          <div className="mb-4">
            <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
              Website URL to Audit
            </label>
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            {loading ? "Auditing..." : "Start Audit"}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 text-red-800">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Audit Results</h2>

            {/* Summary */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-lg font-semibold text-gray-900 mb-2">{result.summary}</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">{result.criticalCount}</p>
                  <p className="text-sm text-gray-700">Critical Issues</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-600">{result.seriousCount}</p>
                  <p className="text-sm text-gray-700">Serious Issues</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">{result.score}</p>
                  <p className="text-sm text-gray-700">A11y Score</p>
                </div>
              </div>
            </div>

            {/* Findings */}
            {result.findings.length > 0 ? (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Issues Found</h3>
                <div className="space-y-4">
                  {result.findings.map((finding, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-l-4 ${
                        finding.impact === "critical"
                          ? "bg-red-50 border-red-500"
                          : "bg-yellow-50 border-yellow-500"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-bold text-gray-900">{finding.problem}</h4>
                          <p className="text-sm text-gray-600">{finding.id}</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            finding.impact === "critical"
                              ? "bg-red-200 text-red-800"
                              : "bg-yellow-200 text-yellow-800"
                          }`}
                        >
                          {finding.impact}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{finding.userImpact}</p>
                      <div className="bg-white p-2 rounded text-sm text-gray-600 font-mono">
                        <p className="font-bold mb-1">Element:</p>
                        <p>{finding.element}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-green-800 font-semibold">✓ No critical or serious issues found!</p>
              </div>
            )}

            {/* Metadata */}
            <div className="mt-6 pt-4 border-t border-gray-200 text-sm text-gray-600">
              <p>URL: {result.url}</p>
              <p>Audited: {new Date(result.timestamp).toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
