import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "../src/styles/globals.css"
import { App } from "./App"
import { Dashboard } from "./Dashboard"
import { Showcase } from "./Showcase"

// Three pages: the component sheet (#/), the dashboard kit (#/dashboard) and the showcase kit (#/showcase).
function Root() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  if (hash.startsWith("#/dashboard")) return <Dashboard />
  if (hash.startsWith("#/showcase")) return <Showcase />
  return <App />
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
