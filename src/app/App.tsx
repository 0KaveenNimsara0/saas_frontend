import { AppRoutes } from "@/app/routes"
import { Providers } from "./Providers"
import { BrowserRouter } from "react-router-dom"

export function App() {
  return (
    <BrowserRouter>
      <Providers>
        <AppRoutes />
      </Providers>
    </BrowserRouter>
  )
}

export default App
