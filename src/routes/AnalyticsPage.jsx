import React, { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

function AnalyticsWidget({ shouldCrash }) {
  if (shouldCrash) {
    throw new Error("Analytics widget crashed!");
  }
  // heavy chart placeholder
  return (
    <div>
      <h3>Trading Volume Chart</h3>
      <p>[Imagine a huge chart library here]</p>
    </div>
  );
}

function AnalyticsFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Analytics failed to load:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

export default function AnalyticsPage() {
  const [crash, setCrash] = useState(false);

  return (
    <div>
      <h2>Analytics</h2>
      <button onClick={() => setCrash(true)}>Simulate Crash</button>

      <ErrorBoundary
        FallbackComponent={AnalyticsFallback}
        onReset={() => setCrash(false)}
      >
        <AnalyticsWidget shouldCrash={crash} />
      </ErrorBoundary>
    </div>
  );
}
