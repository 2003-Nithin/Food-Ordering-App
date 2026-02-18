import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Cart.module.css'

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)

  const deliveryFee = totalPrice > 0 ? 1.99 : 0
  const tax = totalPrice * 0.08
  const total = totalPrice + deliveryFee + tax

  const handlePlaceOrder = () => {
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <main className={styles.main}>
        <div className={styles.success}>
          <div className={styles.successIcon}>🎉</div>
          <h2 className={styles.successTitle}>Order Placed!</h2>
          <p className={styles.successSub}>Your order is confirmed and is being prepared. Estimated delivery in 30–45 minutes.</p>
          <Link to="/" className={styles.continueBtn}>Back to Discover</Link>
        </div>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className={styles.main}>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add items from a restaurant to get started</p>
          <Link to="/" className={styles.browseBtn}>Browse Restaurants</Link>
        </div>
      </main>
    )
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Your Cart</h1>

        <div className={styles.layout}>
          {/* Items */}
          <div className={styles.items}>
            {items.map(item => (
              <div key={item.id} className={styles.item} style={{ animationDelay: '0.05s' }}>
                <img src={item.image} alt={item.name} className={styles.itemImg} />
                <div className={styles.itemInfo}>
                  <h4 className={styles.itemName}>{item.name}</h4>
                  <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                </div>
                <div className={styles.itemActions}>
                  <div className={styles.qtyControl}>
                    <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span className={styles.qty}>{item.quantity}</span>
                    <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <p className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</p>
                  <button className={styles.removeBtn} onClick={() => removeItem(item.id)} title="Remove">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            <button className={styles.clearBtn} onClick={clearCart}>
              Clear cart
            </button>
          </div>

          {/* Summary */}
          <div className={styles.summary}>
            <h3 className={styles.summaryTitle}>Order Summary</h3>

            <div className={styles.summaryRows}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Delivery fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span className={styles.totalAmount}>${total.toFixed(2)}</span>
            </div>

            {/* Delivery address */}
            <div className={styles.addressSection}>
              <label className={styles.label}>Delivery Address</label>
              <input
                type="text"
                className={styles.input}
                defaultValue="123 Main Street, Apt 4B"
                placeholder="Enter delivery address"
              />
            </div>

            <div className={styles.paymentSection}>
              <label className={styles.label}>Payment</label>
              <div className={styles.paymentOption}>
                <span>💳</span>
                <span>•••• •••• •••• 4242</span>
              </div>
            </div>

            <button className={styles.placeOrderBtn} onClick={handlePlaceOrder}>
              Place Order · ${total.toFixed(2)}
            </button>

            <p className={styles.disclaimer}>
              By placing your order, you agree to our terms and conditions.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
