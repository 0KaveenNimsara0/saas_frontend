import { AppRoutes } from "@/app/routes"
import { Providers } from "./Providers"
import { BrowserRouter } from "react-router-dom"

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Providers>
        <AppRoutes />
      </Providers>
    </BrowserRouter>
  )
}

export default App
