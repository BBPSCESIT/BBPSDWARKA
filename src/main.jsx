import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ScrollToHash from "./components/ScrollToHash.jsx";
import { HelmetProvider } from "react-helmet-async";
import "aos/dist/aos.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename="/">
        <ScrollToHash />
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
