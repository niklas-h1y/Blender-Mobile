import React from "react";
import { createRoot } from "react-dom/client";
import htm from "htm";
import App from "./App.jsx";
import "./styles.css";

const html = htm.bind(React.createElement);

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("Blender Lite failed to render:", error, info);
  }
  render() {
    if (this.state.error) {
      return React.createElement("main", {
        style: { minHeight: "100vh", padding: "24px", boxSizing: "border-box", background: "#202124", color: "#f4f4f5", fontFamily: "system-ui", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }
      }, [
        React.createElement("h1", { key: "title" }, "Blender Lite couldn't start"),
        React.createElement("p", { key: "message" }, String(this.state.error?.message || this.state.error)),
        React.createElement("p", { key: "hint" }, "Reload the page. If this keeps happening, share this error message.")
      ]);
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(html`<${AppErrorBoundary}><${App} /></${AppErrorBoundary}>`);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(error => console.warn("Service worker registration failed:", error));
  });
}