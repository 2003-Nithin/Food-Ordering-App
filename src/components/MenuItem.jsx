import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import styles from './MenuItem.module.css'

export default function MenuItem({ item, restaurantId }) {
  const { addItem, items, updateQuantity } = useCart()
  const [adding, setAdding] = useState(false)

  const cartItem = items.find(i => i.id === item.id)
  const qty = cartItem ? cartItem.quantity : 0

  const handleAdd = () => {
    addItem({ ...item, restaurantId })
    setAdding(true)
    setTimeout(() => setAdding(false), 300)
  }

  const handleIncrease = () => updateQuantity(item.id, qty + 1)
  const handleDecrease = () => updateQuantity(item.id, qty - 1)

  return (
    <div className={styles.item}>
      <div className={styles.content}>
        <div>
          {item.popular && <span className={styles.popularBadge}>✦ Popular</span>}
          <h4 className={styles.name}>{item.name}</h4>
          <p className={styles.description}>{item.description}</p>
          <p className={styles.price}>${item.price.toFixed(2)}</p>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.imageWrap}>
          <img src={item.image} alt={item.name} className={styles.image} loading="lazy" />
        </div>
        {qty === 0 ? (
          <button
            className={`${styles.addBtn} ${adding ? styles.adding : ''}`}
            onClick={handleAdd}
          >
            +
          </button>
        ) : (
          <div className={styles.qtyControl}>
            <button className={styles.qtyBtn} onClick={handleDecrease}>−</button>
            <span className={styles.qty}>{qty}</span>
            <button className={styles.qtyBtn} onClick={handleIncrease}>+</button>
          </div>
        )}
      </div>
    </div>
  )
}
