import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { totalItems } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>🔥</span>
        <span className={styles.logoText}>Crave</span>
      </Link>

      <div className={styles.links}>
        <Link to="/" className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`}>Discover</Link>
        <Link to="/orders" className={`${styles.link} ${location.pathname === '/orders' ? styles.active : ''}`}>Orders</Link>
      </div>

      <Link to="/cart" className={styles.cartBtn}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
      </Link>
    </nav>
  )
}
