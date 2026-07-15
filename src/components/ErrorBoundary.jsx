import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("App crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#FAF7F2", fontFamily: "'Jost', sans-serif", padding: "2rem" }}>
          <div style={{ textAlign: "center", maxWidth: 480 }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "3rem", color: "#C9A84C", marginBottom: "0.5rem" }}>Kalyana</div>
            <h2 style={{ fontSize: "1.4rem", color: "#1A1208", marginBottom: "0.75rem", fontWeight: 400 }}>Something went wrong</h2>
            <p style={{ color: "#7A6040", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "0.5rem" }}>
              {this.state.error?.message || "An unexpected error occurred."}
            </p>
            <p style={{ color: "#7A6040", fontSize: "0.82rem", marginBottom: "2rem" }}>
              Make sure both the frontend and backend servers are running.
            </p>
            <button
              onClick={() => { this.setState({ hasError: false, error: null }); window.location.href = "/"; }}
              style={{ background: "#C9A84C", color: "#1A1208", border: "none", padding: "0.75rem 2rem", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
