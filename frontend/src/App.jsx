import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Todos from './pages/Todos'

// protected route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/todos" element={
        <ProtectedRoute>
          <Todos />
        </ProtectedRoute>
      } />
      <Route path="/" element={<Navigate to="/todos" />} />
    </Routes>
  )
}

export default App