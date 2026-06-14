/* STYLES */
import "./main.css";

/* DEPENDENCIES */
import { StrictMode } from "react";
import { type Root, createRoot } from "react-dom/client";

/* COMPONENTS */
import { App } from "./components/App/App";

// Creacion y renderizado de la raiz de la aplicacion

const root: Root = createRoot(document.querySelector("#root")!);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);