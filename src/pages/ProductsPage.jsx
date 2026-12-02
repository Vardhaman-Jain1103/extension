import React, { useState } from 'react'
import '../styles/ProductsPage.css'

export default function ProductsPage({ onNavigate, user, setUser }) {
  const [cart, setCart] = useState([])
  const [filters, setFilters] = useState({ category: 'all', priceRange: 'all' })
  const [searchTerm, setSearchTerm] = useState('')
  const [showCart, setShowCart] = useState(false)

  const products = [
    { id: 1, name: 'Pro Plan', price: 99, category: 'software', rating: 4.8, inStock: true },
    { id: 2, name: 'Business Plan', price: 299, category: 'software', rating: 4.9, inStock: true },
    { id: 3, name: 'Premium Support', price: 49, category: 'support', rating: 4.7, inStock: true },
    { id: 4, name: 'Analytics Suite', price: 149, category: 'tools', rating: 4.6, inStock: true },
    { id: 5, name: 'Mobile App', price: 29, category: 'software', rating: 4.5, inStock: false },
    { id: 6, name: 'Integration Kit', price: 199, category: 'tools', rating: 4.8, inStock: true },
    { id: 7, name: 'Training Package', price: 399, category: 'support', rating: 4.9, inStock: true },
    { id: 8, name: 'API License', price: 199, category: 'software', rating: 4.7, inStock: true },
  ]

  const filteredProducts = products.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) return false
    if (filters.priceRange === '0-100' && product.price > 100) return false
    if (filters.priceRange === '100-300' && (product.price <= 100 || product.price > 300)) return false
    if (filters.priceRange === '300+' && product.price <= 300) return false
    if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase())) return false
    return true
  })

  const handleAddToCart = (product) => {
    setCart([...cart, product])
    setTimeout(() => {
      const index = cart.indexOf(product)
      if (index > -1) {
        const newCart = [...cart]
        newCart.splice(index, 1)
        setCart(newCart)
      }
    }, 2000)
  }

  const handleRemoveFromCart = (index) => {
    const newCart = [...cart]
    newCart.splice(index, 1)
    setCart(newCart)
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="products-page">
      <section className="products-header">
        <h1>Our Products</h1>
        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cart.length})
        </div>
      </section>

      {showCart && (
        <section className="cart-panel">
          <h2>Shopping Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              <ul className="cart-items">
                {cart.map((item, idx) => (
                  <li key={idx} className="cart-item">
                    <span>{item.name} - ${item.price}</span>
                    <button
                      className="btn-remove"
                      onClick={() => handleRemoveFromCart(idx)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div className="cart-total">Total: ${cartTotal}</div>
              <button className="btn-checkout">Proceed to Checkout</button>
            </>
          )}
        </section>
      )}

      <section className="products-container">
        <aside className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="all">All Categories</option>
              <option value="software">Software</option>
              <option value="support">Support</option>
              <option value="tools">Tools</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="price">Price Range</label>
            <select
              id="price"
              value={filters.priceRange}
              onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
            >
              <option value="all">All Prices</option>
              <option value="0-100">$0 - $100</option>
              <option value="100-300">$100 - $300</option>
              <option value="300+">$300+</option>
            </select>
          </div>

          <button
            className="btn-reset"
            onClick={() => { setFilters({ category: 'all', priceRange: 'all' }); setSearchTerm(''); }}
          >
            Reset Filters
          </button>
        </aside>

        <section className="products-grid">
          {filteredProducts.length === 0 ? (
            <p className="no-products">No products found matching your criteria</p>
          ) : (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-header">
                  <h3>{product.name}</h3>
                  {!product.inStock && <span className="out-of-stock">Out of Stock</span>}
                </div>
                <p className="product-price">${product.price}</p>
                <div className="product-rating">
                  {'⭐'.repeat(Math.floor(product.rating))} {product.rating}
                </div>
                <button
                  className={`btn-add-cart ${!product.inStock ? 'disabled' : ''}`}
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  id={`add-to-cart-${product.id}`}
                >
                  {product.inStock ? 'Add to Cart' : 'Unavailable'}
                </button>
              </div>
            ))
          )}
        </section>
      </section>
    </div>
  )
}
