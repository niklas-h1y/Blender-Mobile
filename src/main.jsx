import React from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import htm from "https://esm.sh/htm@3.1.1";
import App from "./App.jsx";
export const html = htm.bind(React.createElement);
createRoot(document.getElementById("root")).render(html`<App />`);
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./public/sw.js", {scope:"./"}).catch(console.error));
}