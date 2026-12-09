export type ErrorSeverity = "error" | "warning" | "info";

export type ErrorMechanism = "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";

export interface ErrorReportContext {
  boundary?: string;
  route?: string;
  severity?: ErrorSeverity;
  mechanism?: ErrorMechanism;
  [key: string]: unknown;
}

export interface ErrorReport {
  message: string;
  name: string;
  stack?: string;
  timestamp: string;
  route: string;
  context: ErrorReportContext;
}

type ErrorListener = (report: ErrorReport) => void;

const listeners = new Set<ErrorListener>();

export function subscribeToErrors(listener: ErrorListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function normalizeError(error: unknown): { name: string; message: string; stack?: string } {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }
  if (typeof error === "string") {
    return { name: "Error", message: error };
  }
  try {
    return { name: "UnknownError", message: JSON.stringify(error) };
  } catch {
    return { name: "UnknownError", message: String(error) };
  }
}

/**
 * Independent application error reporter.
 * Logs structured diagnostics in development/runtime and notifies registered listeners
 * without relying on any external platform SDK.
 */
export function reportAppError(error: unknown, context: ErrorReportContext = {}): ErrorReport {
  const normalized = normalizeError(error);
  const route = context.route ?? (typeof window !== "undefined" ? window.location.pathname : "ssr");

  const report: ErrorReport = {
    ...normalized,
    timestamp: new Date().toISOString(),
    route,
    context: {
      mechanism: "react_error_boundary",
      severity: "error",
      ...context,
    },
  };

  if (typeof console !== "undefined") {
    console.error("[HitmanDashboard:Error]", report);
  }

  for (const listener of listeners) {
    try {
      listener(report);
    } catch {
      // Never let a telemetry listener crash the error boundary.
    }
  }

  return report;
}
