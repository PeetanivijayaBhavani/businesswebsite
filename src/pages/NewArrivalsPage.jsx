import React from 'react'
import { products } from '../data/products'
import BangleCard from '../components/BangleCard'

const NewArrivalsPage = () => {
  // Filter for the latest 8 items
  const newArrivals = products.slice(-8).reverse()

  return (
    <div className="new-arrivals-page py-5 mt-5">
      <div className="container-fluid px-lg-5 py-5">
        <div className="text-center mb-5 animate-fade-up">
          <h6 className="text-gold text-uppercase fw-bold ls-2 mb-2">The Latest Trends</h6>
          <h1 className="display-4 fw-bold" style={{ color: 'var(--royal-violet)' }}>New Arrivals</h1>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>Explore our freshest handcrafted silk thread bangle designs, curated specifically for this season's elegance.</p>
          <div className="bg-gold mx-auto mt-4" style={{ height: '3px', width: '100px' }}></div>
        </div>
        
        <div className="row g-3 row-cols-2 row-cols-md-3 row-cols-lg-4 justify-content-center">
          {newArrivals.map(product => (
            <div key={product.id} className="col">
              <div className="position-relative h-100">
                <BangleCard product={product} />
                <div className="position-absolute top-0 start-0 m-2" style={{ zIndex: 10 }}>
                   <span className="badge bg-gold text-white p-1 px-2 rounded-pill shadow-lg fw-bold small">NEW</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NewArrivalsPage
