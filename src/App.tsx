import { Outlet } from "react-router"
import Admin from "./components/admin/admin"
import '../public/css/style.css'
import Header from "./components/admin/header"

const App = () => {
  return (
    <div>
      <div>
        <Admin></Admin>
      </div>
    </div>
  )
}

export default App