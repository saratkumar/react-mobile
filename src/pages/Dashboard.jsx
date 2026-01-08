import { useNavigate } from 'react-router-dom'
import { Line, Bar, Pie } from 'react-chartjs-2'
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend } from 'chart.js'
import './Dashboard.css'
import Header from '../components/Header'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend)

import Sidebar from '../components/Sidebar'

export default function Dashboard() {
  const navigate = useNavigate()

  function handleLogout() {
    sessionStorage.removeItem('auth')
    navigate('/login')
  }

  const lineData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      { label: 'Visitors', data: [120, 200, 170, 250, 300, 280, 330], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)' }
    ]
  }

  const barData = {
    labels: ['North', 'South', 'East', 'West'],
    datasets: [{ label: 'Signups', data: [50, 70, 40, 60], backgroundColor: ['#f97316', '#ef4444', '#10b981', '#3b82f6'] }]
  }

  const pieData = {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{ data: [60, 30, 10], backgroundColor: ['#6366f1', '#f59e0b', '#06b6d4'] }]
  }

  return (
    <div className="dash-layout">
      <Sidebar />
      <main className="dash-main">
        <div className="dash-root">
          <Header title="Dashboard" onLogout={handleLogout} />

          <section className="metrics">
            <div className="metric">Total Users<br/><strong>12,345</strong></div>
            <div className="metric">Active Today<br/><strong>1,234</strong></div>
            <div className="metric">Conversion<br/><strong>3.7%</strong></div>
          </section>

          <section className="charts">
            <div className="chart-card">
              <h3>Weekly Visitors</h3>
              <Line data={lineData} />
            </div>
            <div className="chart-card">
              <h3>Signups by Region</h3>
              <Bar data={barData} />
            </div>
            <div className="chart-card small">
              <h3>Device Share</h3>
              <Pie data={pieData} />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
