import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AdminGate from "./AdminGate";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {window.location.pathname === "/admin" ? <AdminGate /> : <App />}
  </React.StrictMode>,
);
