import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { products } from '../data/products'
import BangleCard from './BangleCard'

const ProductGrid = () => {
  const searchQuery = useSelector((state) => state.search.query)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Bridal', 'Festive', 'Daily', 'Designer']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section id="collections" className="section-padding bg-light">
      <div className="container-fluid px-lg-5">
        <div className="row mb-5 text-center">
          <div className="col-lg-8 mx-auto">
            <h6 className="text-gold text-uppercase fw-bold ls-2 mb-2">Exquisite Collections</h6>
            <h2 className="display-5 mb-3">Our Handcrafted Designs</h2>
            <div className="bg-gold mx-auto mb-4" style={{ height: '2px', width: '80px' }}></div>
            
            {/* Category Filters */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`btn btn-sm rounded-pill px-4 py-2 fw-bold text-uppercase ls-1 transition ${selectedCategory === cat ? 'bg-violet-gradient text-white' : 'btn-outline-gold'}`}
                  style={{ 
                    borderColor: 'var(--gold-metallic)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {searchQuery && (
              <p className="text-muted mb-4">Showing results for "<span className="text-maroon fw-bold">{searchQuery}</span>"</p>
            )}
          </div>
        </div>

        <div className="row g-3 row-cols-2 row-cols-md-3 row-cols-lg-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="col">
                <BangleCard product={product} />
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <i className="bi bi-search display-1 text-muted opacity-25"></i>
              <h4 className="mt-4 text-muted">No bangles found matching your criteria</h4>
              <button className="btn btn-link text-maroon fw-bold mt-2" onClick={() => {setSelectedCategory('All'); /* Resetting search handled by UI */}}>Clear all filters</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ProductGrid
