import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "../src/styles/globals.css"
import "./system.css"
import { System } from "./System"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <System />
  </StrictMode>
)
