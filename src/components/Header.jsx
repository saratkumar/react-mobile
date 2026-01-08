import { useState, useEffect, useRef } from 'react'
import logo from '../assets/logo.svg'
import Sidebar from './Sidebar'
import './Header.css'

export default function Header({ title, onLogout, variant }) {
  const [open, setOpen] = useState(false)
  const isHero = variant === 'hero'
  const panelRef = useRef(null)
  const hamburgerRef = useRef(null)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    // prevent body scroll when drawer open
    document.body.style.overflow = open ? 'hidden' : ''
    if (open && panelRef.current) {
      // focus first focusable element inside the panel (link or button)
      const el = panelRef.current.querySelector('a,button,input')
      if (el) el.focus()
    } else if (!open && hamburgerRef.current) {
      hamburgerRef.current.focus()
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  function close() { setOpen(false) }

  return (
    <>
      <header className={`app-header ${isHero ? 'hero' : ''}`}>
        <button ref={hamburgerRef} className="hamburger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <span />
        </button>

        <div className={`brand ${isHero ? 'hero' : ''}`}>
          <img src={logo} alt="RegTech logo" />
          <span>RegTech</span>
        </div>
        {!isHero && title ? <h1>{title}</h1> : null}
        {onLogout ? <button className="logout" onClick={onLogout}>Logout</button> : null}
      </header>

      {open && (
        <div className="mobile-drawer" role="dialog" aria-modal="true">
          <div className="mobile-drawer__backdrop" onClick={close} />
          <div ref={panelRef} className="mobile-drawer__panel">
            <Sidebar />
            <button className="drawer-close" onClick={close} aria-label="Close menu">✕</button>
          </div>
        </div>
      )}
    </>
  )
}
