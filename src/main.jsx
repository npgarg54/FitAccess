/* main.jsx: React/Vite entry point that mounts App into the root HTML element. */
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// Global styles load first so component-level CSS can build on them.
import "./styles/global.css";
import "./styles/shared.css";
import "./styles/unused.css";
import App from "./App/App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
