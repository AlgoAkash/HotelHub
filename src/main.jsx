import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

import FavoriteProvider from "./context/FavoriteContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <FavoriteProvider>
      <App />
    </FavoriteProvider>
  </BrowserRouter>
);