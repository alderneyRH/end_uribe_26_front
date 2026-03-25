import { Routes, Route } from 'react-router-dom'
import Home  from './Pages/Home'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Salesrecord from './Pages/Salesrecord'

function App() {
  return (
    <Routes>
      <Route path="/"              element={<Home />} />
      <Route path="/login"         element={<Login />} />
      <Route path="/dashboard"      element={<Dashboard />} />
      <Route path="/Sales-record" element={<Salesrecord />} />
    </Routes>
  )
}
export default App