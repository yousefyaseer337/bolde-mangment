import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import InventoryDashboard from "./assets/dash.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <InventoryDashboard />
  </StrictMode>
);
