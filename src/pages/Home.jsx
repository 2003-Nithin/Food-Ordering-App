import React, { useState, useMemo } from 'react'
import RestaurantCard from '../components/RestaurantCard'
import { restaurants, categories } from '../data/restaurants'
import styles from './Home.module.css'

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('popular')

  const filtered = useMemo(() => {
    let list = restaurants

    if (activeCategory !== 'all') {
      list = list.filter(r => r.category === activeCategory)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(r =>
        r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    else if (sortBy === 'delivery') list = [...list].sort((a, b) => a.deliveryFee - b.deliveryFee)
    else if (sortBy === 'time') list = [...list].sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime))

    return list
  }, [activeCategory, search, sortBy])

  return (
    <main className={styles.main}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>🔥 Hot & Fresh Near You</p>
          <h1 className={styles.heroTitle}>
            What are you<br />
            <span className={styles.highlight}>craving</span> today?
          </h1>
          <p className={styles.heroSub}>Discover the best restaurants and order your favourite food delivered to your door.</p>

          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Search restaurants, cuisines..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className={styles.clearBtn} onClick={() => setSearch('')}>✕</button>
            )}
          </div>
        </div>
        <div className={styles.heroBg}>
          <div className={styles.blob1} />
          <div className={styles.blob2} />
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <div className={styles.container}>
          <div className={styles.categoryScroll}>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`${styles.catBtn} ${activeCategory === cat.id ? styles.catActive : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className={styles.catEmoji}>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className={styles.results}>
        <div className={styles.container}>
          <div className={styles.resultsHeader}>
            <h2 className={styles.resultsTitle}>
              {search ? `Results for "${search}"` : activeCategory === 'all' ? 'All Restaurants' : categories.find(c => c.id === activeCategory)?.label}
              <span className={styles.count}> ({filtered.length})</span>
            </h2>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="delivery">Free Delivery First</option>
              <option value="time">Fastest Delivery</option>
            </select>
          </div>

          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((r, i) => (
                <RestaurantCard key={r.id} restaurant={r} index={i} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyEmoji}>🍽️</p>
              <h3>No restaurants found</h3>
              <p>Try a different search or category</p>
              <button className={styles.resetBtn} onClick={() => { setSearch(''); setActiveCategory('all') }}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
