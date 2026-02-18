import React from 'react'
import { Link } from 'react-router-dom'
import styles from './RestaurantCard.module.css'

export default function RestaurantCard({ restaurant, index }) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className={styles.card}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className={styles.imageWrap}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.image} loading="lazy" />
        <div className={styles.overlay} style={{ background: `linear-gradient(to top, ${restaurant.coverColor}88, transparent)` }} />
        <div className={styles.tags}>
          {restaurant.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        {restaurant.deliveryFee === 0 && (
          <span className={styles.freeBadge}>FREE Delivery</span>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.top}>
          <h3 className={styles.name}>{restaurant.name}</h3>
          <div className={styles.rating}>
            <span className={styles.star}>★</span>
            <span className={styles.ratingVal}>{restaurant.rating}</span>
            <span className={styles.reviews}>({restaurant.reviews})</span>
          </div>
        </div>
        <p className={styles.cuisine}>{restaurant.cuisine}</p>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {restaurant.deliveryTime}
          </span>
          <span className={styles.dot}>·</span>
          <span className={styles.metaItem}>
            {restaurant.deliveryFee === 0 ? 'Free delivery' : `$${restaurant.deliveryFee} delivery`}
          </span>
          <span className={styles.dot}>·</span>
          <span className={styles.metaItem}>Min ${restaurant.minOrder}</span>
        </div>
      </div>
    </Link>
  )
}
