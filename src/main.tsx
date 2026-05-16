import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./routes/AppRouter";
import { getCatalogIssues } from "./utils/dataQuality";
import "./index.css";

const catalogIssues = getCatalogIssues();
if (catalogIssues.length > 0) {
  console.warn("Проблемы в JSON-данных:", catalogIssues);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </React.StrictMode>
);
