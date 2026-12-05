import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Production HTML is pre-rendered for everyone; React adds search and UI behavior.
document.documentElement.dataset.interactive = "true";
createRoot(document.getElementById("root")!).render(<App />);
