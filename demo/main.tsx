import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "../src/styles/globals.css"
import { App } from "./App"
import { Dashboard } from "./Dashboard"

// Two pages: the component sheet (#/) and the dashboard kit (#/dashboard).
function Root() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return hash.startsWith("#/dashboard") ? <Dashboard /> : <App />
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
