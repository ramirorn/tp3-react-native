import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { NotaProvider } from "./context/NotaContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NotaProvider>
      <App />
    </NotaProvider>
  </StrictMode>,
);
