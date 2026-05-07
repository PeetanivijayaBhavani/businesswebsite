import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { clearCart } from '../redux/cartSlice'
import { toast } from 'react-toastify'

const Checkout = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector((state) => state.cart.items)
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', phone: ''
  })

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    toast.success("Order Placed Successfully! Thank you for shopping with us.")
    dispatch(clearCart())
    navigate('/')
  }

  if (cartItems.length === 0 && step !== 3) {
    return (
      <div className="container section-padding text-center">
        <h2 className="display-font mb-4">Your Bag is Empty</h2>
        <Link to="/" className="btn btn-premium">Return to Shop</Link>
      </div>
    )
  }

  return (
    <div className="container section-padding">
      <div className="row g-5">
        {/* Left Side: Forms */}
        <div className="col-lg-7">
          <div className="d-flex gap-4 mb-5 border-bottom pb-3">
             <h5 className={`display-font ${step === 1 ? 'text-gold fw-bold' : 'text-muted'}`} onClick={() => setStep(1)} style={{cursor: 'pointer'}}>1. Shipping</h5>
             <h5 className={`display-font ${step === 2 ? 'text-gold fw-bold' : 'text-muted'}`} style={{cursor: 'pointer'}}>2. Payment</h5>
          </div>

          {step === 1 && (
            <form onSubmit={() => setStep(2)}>
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-bold text-uppercase ls-1">Full Name</label>
                  <input type="text" name="name" className="form-control rounded-0 border-gold p-3" required value={formData.name} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-uppercase ls-1">Email Address</label>
                  <input type="email" name="email" className="form-control rounded-0 border-gold p-3" required value={formData.email} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-uppercase ls-1">Phone Number</label>
                  <input type="tel" name="phone" className="form-control rounded-0 border-gold p-3" required value={formData.phone} onChange={handleInputChange} />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-bold text-uppercase ls-1">Shipping Address</label>
                  <textarea name="address" className="form-control rounded-0 border-gold p-3" rows="3" required value={formData.address} onChange={handleInputChange}></textarea>
                </div>
              </div>
              <button type="submit" className="btn btn-premium w-100 mt-5 py-3">Continue to Payment</button>
            </form>
          )}

          {step === 2 && (
            <div className="animate-fade-up">
              <h6 className="fw-bold mb-4">Select Payment Method</h6>
              <div className="list-group rounded-0 mb-5">
                <label className="list-group-item d-flex gap-3 p-3">
                  <input className="form-check-input flex-shrink-0" type="radio" name="payment" value="cod" defaultChecked />
                  <span className="fw-bold">Cash on Delivery</span>
                </label>
                <label className="list-group-item d-flex gap-3 p-3 opacity-50">
                  <input className="form-check-input flex-shrink-0" type="radio" name="payment" value="online" disabled />
                  <span className="fw-bold">Online Payment (Coming Soon)</span>
                </label>
              </div>
              <div className="d-flex gap-3">
                <button className="btn btn-outline-dark rounded-0 px-4" onClick={() => setStep(1)}>Back</button>
                <button className="btn btn-premium flex-grow-1 py-3" onClick={handlePlaceOrder}>Place Order (₹{cartTotal + 100})</button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Summary */}
        <div className="col-lg-5">
          <div className="bg-white p-4 border border-gold">
            <h4 className="display-font mb-4 border-bottom pb-3">Order Summary</h4>
            {cartItems.map(item => (
              <div key={item.id} className="d-flex justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                  <div className="position-relative">
                    <img src={item.image} alt={item.name} className="rounded" style={{width: '60px', height: '60px', objectFit: 'cover'}} />
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-charcoal">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="ms-3">
                    <h6 className="mb-0 small fw-bold">{item.name}</h6>
                    <small className="text-muted">{item.category}</small>
                  </div>
                </div>
                <p className="mb-0 fw-bold">₹{item.price * item.quantity}</p>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="d-flex justify-content-between mb-4">
              <span className="text-muted">Shipping</span>
              <span>₹100</span>
            </div>
            <div className="d-flex justify-content-between border-top pt-3">
              <h5 className="fw-bold">Total</h5>
              <h5 className="fw-bold text-gold">₹{cartTotal + 100}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
