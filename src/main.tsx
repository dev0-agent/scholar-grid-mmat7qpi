import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ScholarProvider } from "./context/scholar-context"

import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ScholarProvider>
      <App />
    </ScholarProvider>
  </StrictMode>
)
