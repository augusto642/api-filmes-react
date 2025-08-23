// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import App from "./App";
import Favoritos from "./pages/Favoritos";
import Filme from "./pages/Filmes";
import Home from "./pages/Home";
import Search from "./pages/Search";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Home />} />
          <Route path="filme/:id" element={<Filme />} />
          <Route path="search" element={<Search />} />
          <Route path="favorites" element={<Favoritos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);