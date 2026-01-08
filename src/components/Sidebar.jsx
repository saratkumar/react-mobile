import { NavLink, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.svg'
import './Sidebar.css'

export default function Sidebar() {
  const navigate = useNavigate()

  function handleLogout() {
    sessionStorage.removeItem('auth')
    navigate('/login')
  }

  return (
    <nav className="sidebar" aria-label="Main navigation">
      <div className="sidebar-brand">
        <img src={logo} alt="RegTech" />
        <span>RegTech</span>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="icon">🏠</span>
            <span className="label">Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/reports" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="icon">📊</span>
            <span className="label">Reports</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/users" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="icon">👥</span>
            <span className="label">Users</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="icon">⚙️</span>
            <span className="label">Settings</span>
          </NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        <button className="logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  )
}
