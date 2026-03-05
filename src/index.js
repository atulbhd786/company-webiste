import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";
import "./assets/css/style.css";
import { BrowserRouter } from "react-router-dom";

import "./assets/css/default.css";
// import "./assets/css/gallery.min.css";
// import "./assets/css/icons-fa.min.css";

import "./assets/css/slider.min.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/main.css";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render( <BrowserRouter>
    <App />
  </BrowserRouter>);
