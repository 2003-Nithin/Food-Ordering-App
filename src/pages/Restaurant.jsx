import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { restaurants } from '../data/restaurants'
import MenuItem from '../components/MenuItem'
import { useCart } from '../context/CartContext'
import styles from './Restaurant.module.css'

export default function Restaurant() {
  const { id } = useParams()
  const navigate = useNavigate()
  const restaurant = restaurants.find(r => r.id === parseInt(id))
  const { totalItems, totalPrice } = useCart()
  const [activeSection, setActiveSection] = useState('all')

  if (!restaurant) {
    return (
      <div className={styles.notFound}>
        <h2>Restaurant not found</h2>
        <Link to="/" className={styles.backLink}>← Back to discover</Link>
      </div>
    )
  }

  const menuCategories = ['all', ...new Set(restaurant.menu.map(i => i.category))]

  const filteredMenu = activeSection === 'all'
    ? restaurant.menu
    : restaurant.menu.filter(i => i.category === activeSection)

  return (
    <main className={styles.main}>
      {/* Cover */}
      <div className={styles.cover}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.coverImg} />
        <div className={styles.coverOverlay} style={{ background: `linear-gradient(to top, ${restaurant.coverColor}CC, transparent 60%)` }} />
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back
        </button>
        <div className={styles.coverInfo}>
          <h1 className={styles.coverName}>{restaurant.name}</h1>
          <p className={styles.coverCuisine}>{restaurant.cuisine}</p>
        </div>
      </div>

      {/* Info Bar */}
      <div className={styles.infoBar}>
        <div className={styles.infoContainer}>
          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <span className={styles.star}>★</span>
              <strong>{restaurant.rating}</strong>
              <span className={styles.infoSub}>({restaurant.reviews} reviews)</span>
            </div>
            <div className={styles.infoDivider} />
            <div className={styles.infoItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <strong>{restaurant.deliveryTime}</strong>
            </div>
            <div className={styles.infoDivider} />
            <div className={styles.infoItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <strong>{restaurant.deliveryFee === 0 ? 'Free Delivery' : `$${restaurant.deliveryFee} delivery`}</strong>
            </div>
            <div className={styles.infoDivider} />
            <div className={styles.infoItem}>
              <span>Min order</span>
              <strong>${restaurant.minOrder}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className={styles.content}>
        <div className={styles.container}>
          {/* Section tabs */}
          <div className={styles.sectionTabs}>
            {menuCategories.map(cat => (
              <button
                key={cat}
                className={`${styles.sectionTab} ${activeSection === cat ? styles.sectionTabActive : ''}`}
                onClick={() => setActiveSection(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className={styles.menuList}>
            {filteredMenu.map(item => (
              <MenuItem key={item.id} item={item} restaurantId={restaurant.id} />
            ))}
          </div>
        </div>
      </div>

      {/* Cart Bar */}
      {totalItems > 0 && (
        <div className={styles.cartBar}>
          <div className={styles.cartBarInner}>
            <div className={styles.cartBarLeft}>
              <span className={styles.cartCount}>{totalItems}</span>
              <span className={styles.cartBarText}>items in cart</span>
            </div>
            <Link to="/cart" className={styles.cartBarBtn}>
              View Cart · ${totalPrice.toFixed(2)}
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
