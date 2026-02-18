import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Orders.module.css'

const mockOrders = [
  {
    id: 'ORD-8821',
    restaurant: 'Inferno Pizzeria',
    items: ['Truffle Bianca', 'Margherita Classic'],
    total: 38.97,
    status: 'delivered',
    date: 'Feb 15, 2026',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&q=80'
  },
  {
    id: 'ORD-7742',
    restaurant: 'Sakura Sushi Bar',
    items: ['Dragon Roll', 'Salmon Nigiri (6pc)'],
    total: 34.97,
    status: 'on-the-way',
    date: 'Feb 18, 2026',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=120&q=80'
  },
  {
    id: 'ORD-6530',
    restaurant: 'Spice Route',
    items: ['Lamb Biryani', 'Butter Chicken', 'Garlic Naan (3pc)'],
    total: 41.96,
    status: 'cancelled',
    date: 'Feb 10, 2026',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=120&q=80'
  },
]

const statusConfig = {
  delivered: { label: 'Delivered', color: 'var(--sage)', bg: '#e9f2ea' },
  'on-the-way': { label: 'On the way 🛵', color: 'var(--ember)', bg: '#fdf0ea' },
  cancelled: { label: 'Cancelled', color: 'var(--muted)', bg: '#f4f0ea' },
}

export default function Orders() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Your Orders</h1>

        <div className={styles.list}>
          {mockOrders.map((order, i) => {
            const status = statusConfig[order.status]
            return (
              <div key={order.id} className={styles.order} style={{ animationDelay: `${i * 0.08}s` }}>
                <img src={order.image} alt={order.restaurant} className={styles.orderImg} />
                <div className={styles.orderInfo}>
                  <div className={styles.orderTop}>
                    <div>
                      <h3 className={styles.orderRestaurant}>{order.restaurant}</h3>
                      <p className={styles.orderItems}>{order.items.join(', ')}</p>
                    </div>
                    <span
                      className={styles.statusBadge}
                      style={{ color: status.color, background: status.bg }}
                    >
                      {status.label}
                    </span>
                  </div>
                  <div className={styles.orderBottom}>
                    <span className={styles.orderId}>{order.id}</span>
                    <span className={styles.orderDate}>{order.date}</span>
                    <span className={styles.orderTotal}>${order.total.toFixed(2)}</span>
                  </div>
                </div>
                <button className={styles.reorderBtn}>Reorder</button>
              </div>
            )
          })}
        </div>

        <div className={styles.cta}>
          <p>Hungry again?</p>
          <Link to="/" className={styles.browseBtn}>Browse Restaurants</Link>
        </div>
      </div>
    </main>
  )
}
