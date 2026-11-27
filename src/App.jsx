
import React, { useState } from 'react'

const products = [
  // WOMEN
  { id: 1, name: "Floral Summer Top", price: 699, category: "Women", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600" },
  { id: 2, name: "Elegant Party Dress", price: 1499, category: "Women", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600" },
  { id: 3, name: "Classic Denim Jeans", price: 999, category: "Women", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600" },
  { id: 4, name: "Casual White Shirt", price: 799, category: "Women", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600" },
  { id: 6, name: "Women's Blazer", price: 1599, category: "Women", image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600" },
  { id: 7, name: "Casual Midi Dress", price: 1199, category: "Women", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600" },
  { id: 8, name: "Women's Hoodie", price: 999, category: "Women", image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600" },
  { id: 10, name: "Printed Casual Top", price: 599, category: "Women", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600" },

  // MEN
  { id: 11, name: "Men's Casual T-Shirt", price: 599, category: "Men", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
  { id: 12, name: "Men's Denim Jacket", price: 1599, category: "Men", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600" },
  { id: 13, name: "Men's Formal Shirt", price: 899, category: "Men", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600" },
  { id: 14, name: "Men's Casual Trousers", price: 1099, category: "Men", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600" },
  { id: 16, name: "Men's Hoodie", price: 1199, category: "Men", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600" },
  { id: 17, name: "Men's Casual Jacket", price: 1799, category: "Men", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600" },
  { id: 18, name: "Men's White Shirt", price: 999, category: "Men", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600" },
  { id: 19, name: "Men's Blue Jeans", price: 1299, category: "Men", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600" },
  { id: 20, name: "Men's Sweatshirt", price: 1099, category: "Men", image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600" },

  // FOOTWEAR
  { id: 21, name: "Classic White Sneakers", price: 1299, category: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { id: 22, name: "Women's Stylish Heels", price: 1199, category: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600" },
  { id: 23, name: "Casual Running Shoes", price: 1499, category: "Footwear", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600" },
  { id: 24, name: "Everyday Sandals", price: 699, category: "Footwear", image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=600" },
  { id: 26, name: "Classic Black Boots", price: 1999, category: "Footwear", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600" },
  { id: 27, name: "Sport Training Shoes", price: 1599, category: "Footwear", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600" },
  { id: 28, name: "Women's Flats", price: 799, category: "Footwear", image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=600" },
  { id: 29, name: "Men's Casual Loafers", price: 1399, category: "Footwear", image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=600" },
  { id: 30, name: "Trendy Sliders", price: 499, category: "Footwear", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600" },

  // ACCESSORIES
  { id: 31, name: "Trendy Handbag", price: 899, category: "Accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
  { id: 32, name: "Classic Wrist Watch", price: 1299, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
  { id: 33, name: "Stylish Sunglasses", price: 499, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
  { id: 34, name: "Elegant Shoulder Bag", price: 1099, category: "Accessories", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" },
  { id: 35, name: "Fashion Backpack", price: 999, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
  { id: 36, name: "Silver Necklace", price: 699, category: "Accessories", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600" },
  { id: 37, name: "Leather Wallet", price: 599, category: "Accessories", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600" },
  { id: 38, name: "Fashion Earrings", price: 399, category: "Accessories", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600" },
  { id: 39, name: "Stylish Cap", price: 449, category: "Accessories", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600" },
  { id: 40, name: "Fashion Bracelet", price: 549, category: "Accessories", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600" }
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const [showAuth, setShowAuth] = useState(false)
  const [isSignup, setIsSignup] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('stylenestLoggedInUser')) || null
    } catch {
      return null
    }
  })

  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id)

    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }

    alert(`${product.name} added to cart!`)
  }

  const changeQuantity = (id, amount) => {
    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + amount }
        : item
    ).filter((item) => item.quantity > 0))
  }

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const handleAuth = (e) => {
    e.preventDefault()

    if (isSignup) {
      if (!passwordRegex.test(password)) {
        alert('Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.')
        return
      }

      const user = { name, email, password }

      localStorage.setItem('stylenestUser', JSON.stringify(user))

      const sessionUser = { name, email }
      localStorage.setItem('stylenestLoggedInUser', JSON.stringify(sessionUser))

      setCurrentUser(sessionUser)
      alert('Account created successfully!')
    } else {
      const savedUser = JSON.parse(localStorage.getItem('stylenestUser'))

      if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
      ) {
        const sessionUser = {
          name: savedUser.name,
          email: savedUser.email
        }

        localStorage.setItem('stylenestLoggedInUser', JSON.stringify(sessionUser))
        setCurrentUser(sessionUser)
        alert('Login successful!')
      } else {
        alert('Invalid email or password. Please try again.')
        return
      }
    }

    setShowAuth(false)
    setName('')
    setEmail('')
    setPassword('')
  }

  const logout = () => {
    localStorage.removeItem('stylenestLoggedInUser')
    setCurrentUser(null)
    alert('You have logged out.')
  }

  const handleCheckout = (e) => {
    e.preventDefault()

    alert('Your order has been placed successfully! Thank you for shopping with StyleNest.')

    setCart([])
    setShowCheckout(false)
    setShowCart(false)
    setPaymentMethod('Cash on Delivery')
  }

  const selectCategory = (selected) => {
    setCategory(selected)
    setSearch('')
    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand" href="#home">
            StyleNest
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">
            <div className="navbar-nav ms-auto align-items-lg-center">
              <a className="nav-link" href="#home">Home</a>
              <a className="nav-link" href="#categories">Categories</a>
              <a className="nav-link" href="#products">Products</a>
              <a className="nav-link" href="#about">About</a>
              <a className="nav-link" href="#contact">Contact</a>

              <button
                className="btn btn-outline-light ms-lg-3 mt-2 mt-lg-0"
                onClick={() => setShowCart(true)}
              >
                Cart ({totalItems})
              </button>

              {currentUser ? (
                <>
                  <span className="text-white ms-lg-3 mt-2 mt-lg-0">
                    Hi, {currentUser.name}
                  </span>
                  <button
                    className="btn btn-warning ms-lg-2 mt-2 mt-lg-0"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  className="btn btn-warning ms-lg-3 mt-2 mt-lg-0"
                  onClick={() => {
                    setIsSignup(true)
                    setShowAuth(true)
                  }}
                >
                  Login / Signup
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="container text-center">
          <h1>Discover Your Style</h1>
          <p>New Trends. New Looks. Just You.</p>
          <button
            className="btn btn-light btn-lg mt-3"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Collection
          </button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container" id="categories">
        <h2 className="text-center">Shop By Category</h2>

        <div className="row g-4 text-center">
          {[
            { title: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600' },
            { title: 'Men', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600' },
            { title: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
            { title: 'Accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600' }
          ].map((item) => (
            <div className="col-6 col-md-3" key={item.title}>
              <div
                className="card h-100"
                onClick={() => selectCategory(item.title)}
                style={{ cursor: 'pointer' }}
              >
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: '190px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5>{item.title}</h5>
                  <button className="btn btn-dark btn-sm">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="container" id="products">
        <h2 className="text-center">Our Products</h2>

        <div className="row mb-4 g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Women">Women</option>
              <option value="Men">Men</option>
              <option value="Footwear">Footwear</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {['All', 'Women', 'Men', 'Footwear', 'Accessories'].map((item) => (
            <button
              key={item}
              className={`btn ${category === item ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="text-muted">
          Showing {filteredProducts.length} products
        </p>

        <div className="row g-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={product.image}
                    className="card-img-top"
                    alt={product.name}
                    style={{ height: '260px', objectFit: 'cover' }}
                  />

                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-secondary align-self-start mb-2">
                      {product.category}
                    </span>

                    <h5 className="card-title">{product.name}</h5>

                    <h5 className="text-dark">₹{product.price}</h5>

                    <button
                      className="btn btn-dark mt-auto"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h4>No products found.</h4>
              <button
                className="btn btn-dark mt-2"
                onClick={() => {
                  setSearch('')
                  setCategory('All')
                }}
              >
                Show All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section className="container-fluid" id="about">
        <div className="container text-center">
          <h2>About StyleNest</h2>
          <p className="mx-auto" style={{ maxWidth: '750px' }}>
            Welcome to StyleNest, your destination for fashion and lifestyle.
            Discover trendy clothing, stylish footwear and beautiful
            accessories for men and women. We bring fashion and comfort
            together to help you express your unique style.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="container" id="contact">
        <h2 className="text-center">Contact Us</h2>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                alert('Thank you for contacting StyleNest!')
                e.currentTarget.reset()
              }}
            >
              <input
                className="form-control mb-3"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
                required
              />

              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Your Message"
                required
              ></textarea>

              <button type="submit" className="btn btn-dark w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center">
        <p className="mb-1">© 2026 StyleNest. All Rights Reserved.</p>
        <p className="mb-0">Fashion is what you buy. Style is what you do with it.</p>
      </footer>

      {/* LOGIN / SIGNUP POPUP */}
      {showAuth && (
        <div className="auth-overlay">
          <div className="card p-4 shadow">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3>{isSignup ? 'Create Account' : 'Login'}</h3>
              <button
                className="btn-close"
                onClick={() => setShowAuth(false)}
              ></button>
            </div>

            <form onSubmit={handleAuth}>
              {isSignup && (
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}

              <input
                className="form-control mb-3"
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                className="form-control mb-2"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {isSignup && (
                <small className="text-muted d-block mb-3">
                  Password needs 8+ characters, uppercase, lowercase,
                  number and special character.
                </small>
              )}

              <button className="btn btn-dark w-100" type="submit">
                {isSignup ? 'Sign Up' : 'Login'}
              </button>
            </form>

            <p className="text-center mt-3 mb-0">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}
              {' '}
              <button
                className="btn btn-link p-0"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? 'Login' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
      )}

      {/* CART POPUP */}
      {showCart && (
        <div className="auth-overlay">
          <div className="card p-4 shadow">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3>Your Shopping Cart</h3>
              <button
                className="btn-close"
                onClick={() => setShowCart(false)}
              ></button>
            </div>

            <div style={{ maxHeight: '55vh', overflowY: 'auto' }}>
              {cart.length === 0 ? (
                <p className="text-center py-4">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="d-flex align-items-center border-bottom py-3 gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '65px',
                        height: '65px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />

                    <div className="flex-grow-1">
                      <h6 className="mb-1">{item.name}</h6>
                      <p className="mb-1">₹{item.price}</p>

                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-dark"
                          onClick={() => changeQuantity(item.id, -1)}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className="btn btn-sm btn-outline-dark"
                          onClick={() => changeQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            <h5 className="mt-3">Total: ₹{totalPrice}</h5>

            <button
              className="btn btn-dark w-100 mt-2"
              disabled={cart.length === 0}
              onClick={() => {
                if (!currentUser) {
                  setShowCart(false)
                  setIsSignup(false)
                  setShowAuth(true)
                  alert('Please login before checkout.')
                } else {
                  setShowCheckout(true)
                  setShowCart(false)
                }
              }}
            >
              Proceed to Checkout
            </button>

            <button
              className="btn btn-outline-dark w-100 mt-2"
              onClick={() => setShowCart(false)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* CHECKOUT POPUP */}
      {showCheckout && (
        <div className="auth-overlay">
          <div className="card p-4 shadow">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3>Checkout</h3>
              <button
                className="btn-close"
                onClick={() => setShowCheckout(false)}
              ></button>
            </div>

            <h5 className="mb-3">Order Total: ₹{totalPrice}</h5>

            <form onSubmit={handleCheckout}>
              <input
                className="form-control mb-3"
                type="text"
                placeholder="Full Name"
                defaultValue={currentUser?.name || ''}
                required
              />

              <input
                className="form-control mb-3"
                type="tel"
                placeholder="10-digit Phone Number"
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />

              <textarea
                className="form-control mb-3"
                rows="3"
                placeholder="Delivery Address"
                required
              ></textarea>

              <label className="form-label">Payment Method</label>

              <select
                className="form-select mb-3"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option>Cash on Delivery</option>
                <option>UPI</option>
                <option>Card</option>
              </select>

              <button className="btn btn-dark w-100" type="submit">
                Place Order
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default App
