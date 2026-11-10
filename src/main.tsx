import React, { Component, type ReactNode } from 'react'
import ReactDOM from 'react-dom/client'
import App from "./app/App"
import './styles/index.css'

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class RootErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("DevSecOps Academy uncaught React error:", error, info);
    try {
      fetch('/api/client-error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'React RootErrorBoundary',
          message: error.message,
          stack: error.stack,
          componentStack: info.componentStack,
          url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // ignore
    }
  }

  handleReset = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "#070a12",
            color: "#f87171",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 32,
            fontFamily: "'JetBrains Mono', monospace",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 12 }}>⚡ SYSTEM DIAGNOSTIC ALERT</div>
          <h1 style={{ color: "#f59e0b", fontSize: 18, marginBottom: 16 }}>
            DevSecOps Academy encountered an unexpected runtime state
          </h1>
          <pre
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              borderRadius: 8,
              padding: 16,
              maxWidth: 720,
              width: "100%",
              overflowX: "auto",
              textAlign: "left",
              fontSize: 12,
              color: "#fca5a5",
              whiteSpace: "pre-wrap",
              marginBottom: 24,
            }}
          >
            {this.state.error?.stack || this.state.error?.message || "Unknown error"}
          </pre>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: "#10b981",
                color: "#070a12",
                fontWeight: 700,
                padding: "10px 20px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
              }}
            >
              Retry Reload
            </button>
            <button
              onClick={this.handleReset}
              style={{
                background: "#ef4444",
                color: "#ffffff",
                fontWeight: 700,
                padding: "10px 20px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
              }}
            >
              Clear Storage & Reset
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function mountApplication() {
  const container = document.getElementById('root');
  if (!container) {
    console.error("DOM container #root not found during mount.");
    return;
  }
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <RootErrorBoundary>
        <App />
      </RootErrorBoundary>
    </React.StrictMode>,
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApplication);
} else {
  mountApplication();
}
