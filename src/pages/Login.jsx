import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'
import Header from '../components/Header' 
import logo from '../assets/logo.svg' 

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  
  const navigate = useNavigate()

  // keep a small debug overlay updated so Android WebView behavior is visible
  // useEffect(() => {
  //   const id = setInterval(() => {
  //     setDebug({ hash: window.location.hash, href: window.location.href, auth: sessionStorage.getItem('auth') })
  //   }, 250)
  //   return () => clearInterval(id)
  // }, [])

  // If auth is already set (e.g., WebView didn't navigate), redirect on mount
  // useEffect(() => {
  //   if (sessionStorage.getItem('auth') === 'true') {
  //     console.log('Auth present on mount — attempting redirect')
  //     navigate('/dashboard', { replace: true })
  //     setTimeout(() => {
  //       if (!window.location.hash.includes('/dashboard')) {
  //         // fallback: force a full location replace to the hash route
  //         window.location.replace(window.location.origin + window.location.pathname + '#/dashboard')
  //       }
  //     }, 300)
  //   }
  // }, [navigate])

  // function forceNavigate() {
  //   // aggressive fallback: replace location to ensure WebView goes to the hash route
  //   window.location.replace(window.location.pathname + '#/dashboard')
  // }

  async function handleSubmit(e) {
    e.preventDefault()
    console.log('Login submit', { username, password })
    // setLoading(true)
    // Dummy credentials: admin / password

    navigate('/dashboard', { replace: true })

    // if (username === 'admin' && password === 'password') {
    // } else {
    //   setError('Invalid credentials — try admin / password')
    //   setLoading(false)
    // }
  }

  return (
    <div className="login-container">
      {/* <Header variant="hero" /> */}

      <div className="login-panel">
        {/* <aside className="login-aside">
          <img src={logo} alt="RegTech" />
          <p className="tagline">Compliance monitoring & reporting</p>
        </aside> */}

        <form className="login-card" onSubmit={handleSubmit}>
          <div style={{display:"flex"}} ><img src={logo} alt="RegTech" /><h2>Sign In</h2></div>
        <label>
          Username
          <input  value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {/* {error && <div className="error">{error}</div>} */}
        <button type="submit" >Login</button>
        <p className="hint">Use <strong>admin</strong> / <strong>password</strong></p>

       
      </form>
      </div>
    </div>
  )
}
