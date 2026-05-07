import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { setSearchQuery } from '../redux/searchSlice'
import { removeFromCart, clearCart } from '../redux/cartSlice'

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector((state) => state.cart.items)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0)
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)

  const handleHomeClick = () => {
    navigate('/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg glass-nav sticky-top py-3" style={{ backgroundColor: 'rgba(252, 250, 255, 0.95)', borderBottom: '1px solid var(--orchid-violet)' }}>
        <div className="container">
          <Link className="navbar-brand" to="/" onClick={handleHomeClick} style={{ color: 'var(--royal-violet)' }}>
            <span className="text-gold">THREAD</span> BANGLES
          </Link>
          
          <div className="d-flex align-items-center d-lg-none gap-3">
             <button className="btn btn-link text-dark p-0" onClick={() => setIsSearchOpen(!isSearchOpen)}>
                <i className="bi bi-search fs-5"></i>
             </button>
             <button className="btn btn-link text-dark p-0 position-relative" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
                <i className="bi bi-cart3 fs-5" style={{ color: 'var(--royal-violet)' }}></i>
                {totalQuantity > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-gold">
                    {totalQuantity}
                  </span>
                )}
             </button>
             <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <i className="bi bi-list fs-1 text-gold"></i>
             </button>
          </div>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link px-3 fw-semibold text-uppercase small" to="/" onClick={handleHomeClick} style={{ color: 'var(--charcoal)' }}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3 fw-semibold text-uppercase small" to="/new-arrivals" style={{ color: 'var(--charcoal)' }}>New Arrivals</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3 fw-semibold text-uppercase small" href="/#collections" style={{ color: 'var(--charcoal)' }}>Collections</a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3 fw-semibold text-uppercase small" href="/#about" style={{ color: 'var(--charcoal)' }}>Our Story</a>
              </li>
              
              <li className="nav-item ms-lg-3 d-none d-lg-block">
                <div className="input-group input-group-sm border border-gold rounded-pill px-2" style={{maxWidth: '200px', backgroundColor: 'white'}}>
                  <span className="input-group-text bg-transparent border-0"><i className="bi bi-search text-gold"></i></span>
                  <input 
                    type="text" 
                    className="form-control bg-transparent border-0 shadow-none" 
                    placeholder="Search..." 
                    onChange={(e) => {
                      const query = e.target.value;
                      dispatch(setSearchQuery(query));
                      if (query.length > 0) {
                        // If not on home page, navigate to home first
                        if (window.location.pathname !== '/') {
                          navigate('/');
                          // Small delay to allow home to mount
                          setTimeout(() => {
                            const section = document.getElementById('collections');
                            if (section) section.scrollIntoView({ behavior: 'smooth' });
                          }, 100);
                        } else {
                          const section = document.getElementById('collections');
                          if (section) section.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                  />
                </div>
              </li>

              <li className="nav-item d-none d-lg-block">
                <button className="btn btn-link nav-link px-3 position-relative" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
                  <i className="bi bi-cart3 fs-5" style={{ color: 'var(--royal-violet)' }}></i>
                  {totalQuantity > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-gold">
                      {totalQuantity}
                    </span>
                  )}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Cart Offcanvas */}
      <div className="offcanvas offcanvas-end" tabIndex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
        <div className="offcanvas-header bg-charcoal text-white">
          <h5 className="offcanvas-title display-font" id="cartOffcanvasLabel">Your Shopping Bag</h5>
          <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body d-flex flex-column">
          {cartItems.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
              <p className="mt-3 text-muted">Your bag is empty</p>
              <button className="btn btn-premium mt-3" data-bs-dismiss="offcanvas">Start Shopping</button>
            </div>
          ) : (
            <>
              <div className="flex-grow-1 overflow-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="d-flex align-items-center mb-4 pb-3 border-bottom">
                    <img src={item.image} alt={item.name} className="rounded" style={{ width: '70px', height: '70px', objectFit: 'cover' }} />
                    <div className="ms-3 flex-grow-1">
                      <h6 className="mb-0 fw-bold small">{item.name}</h6>
                      <p className="text-gold fw-bold mb-0 small">₹{item.price} x {item.quantity}</p>
                    </div>
                    <button className="btn btn-link text-danger" onClick={() => dispatch(removeFromCart(item.id))}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-4 border-top">
                <div className="d-flex justify-content-between mb-4">
                  <h5 className="fw-bold text-charcoal">Total</h5>
                  <h5 className="fw-bold text-gold">₹{cartTotal}</h5>
                </div>
                <Link to="/checkout" className="btn btn-premium w-100 py-3 mb-2" onClick={() => {
                  const offcanvas = document.getElementById('cartOffcanvas');
                  const bsOffcanvas = window.bootstrap.Offcanvas.getInstance(offcanvas);
                  bsOffcanvas.hide();
                }}>Proceed to Checkout</Link>
                <button className="btn btn-link w-100 text-muted small" onClick={() => dispatch(clearCart())}>Clear Bag</button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="bg-white border-bottom p-3 d-lg-none">
          <div className="input-group border border-gold rounded-pill px-3">
            <span className="input-group-text bg-transparent border-0"><i className="bi bi-search text-gold"></i></span>
            <input 
              type="text" 
              className="form-control bg-transparent border-0 shadow-none" 
              placeholder="Search handcrafted bangles..." 
              autoFocus
              onChange={(e) => {
                const query = e.target.value;
                dispatch(setSearchQuery(query));
                if (query.length > 0) {
                  if (window.location.pathname !== '/') {
                    navigate('/');
                    setTimeout(() => {
                      const section = document.getElementById('collections');
                      if (section) section.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } else {
                    const section = document.getElementById('collections');
                    if (section) section.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
            />
            <button className="btn btn-link text-dark border-0" onClick={() => setIsSearchOpen(false)}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
