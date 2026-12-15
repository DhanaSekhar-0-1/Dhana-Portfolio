import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  location.pathname === "/" ? (
    <App />
  ) : (
    <main className="wrap">
      <section>
        <small>404</small>
        <h2>Page not found</h2>
        <a className="btn" href="/">
          Return home
        </a>
      </section>
    </main>
  ),
);
