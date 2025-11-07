import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Enregistrement du Service Worker pour PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('SW enregistré:', registration.scope);
      })
      .catch((error) => {
        console.log('Échec enregistrement SW:', error);
      });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
