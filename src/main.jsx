import React from "react";
import { createRoot } from "react-dom/client";
import ForMeron from "./ForMeron.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ForMeron />
  </React.StrictMode>
);
