import React from 'react'
import { products } from '../data/products'
import BangleCard from './BangleCard'

const NewArrivals = () => {
  // Take the last 4 items as new arrivals
  const newArrivals = products.slice(-4).reverse()

  return (
    <section className="new-arrivals-section py-5" style={{ backgroundColor: 'var(--pure-white)' }}>
      <div className="container py-5">
        <div className="text-center mb-5 animate-fade-up">
          <h6 className="text-gold text-uppercase fw-bold ls-2 mb-2">Just In</h6>
          <h2 className="display-5 fw-bold" style={{ color: 'var(--royal-violet)' }}>New Arrivals</h2>
          <div className="bg-gold mx-auto mt-3" style={{ height: '3px', width: '60px' }}></div>
        </div>
        
        <div className="row g-4">
          {newArrivals.map(product => (
            <div key={product.id} className="col-md-6 col-lg-3 position-relative">
              <BangleCard product={product} />
              <div className="position-absolute top-0 start-0 m-3">
                 <span className="badge bg-gold text-white p-2 px-3 rounded-pill shadow-sm">NEW</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-5">
          <a href="#collections" className="btn btn-outline-dark rounded-pill px-5 py-3 text-uppercase fw-bold ls-1">View Full Collection</a>
        </div>
      </div>
    </section>
  )
}

export default NewArrivals
