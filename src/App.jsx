import { HashRouter, Routes, Route, Navigate, Router, BrowserRouter } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import './App.css'

function App() {
  const isAuth = () => sessionStorage.getItem('auth') === 'true'

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* <Route
          path="/dashboard"
          element={isAuth() ? <Dashboard /> : <Navigate to="/login" replace />}
        /> */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
