import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { toast } from 'react-toastify'

const BangleCard = ({ product }) => {
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    dispatch(addToCart(product))
    toast.success(`${product.name} added to bag!`)
  }

  return (
    <div className="col">
      <div className="card bangle-card h-100">
        <div className="position-relative overflow-hidden group">
          <img 
            src={product.image} 
            className="card-img-top transition w-100" 
            alt={product.name} 
            style={{ 
              aspectRatio: '1/1',
              objectFit: 'cover',
              filter: product.filter || 'none'
            }} 
          />
          <div className="card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center opacity-0 transition bg-royal-violet bg-opacity-25">
             <button className="btn btn-premium btn-sm px-3 py-2" style={{ fontSize: '0.7rem' }} onClick={handleAddToCart}>Add to Bag</button>
          </div>
        </div>
        <div className="card-body text-center p-3">
          <span className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>{product.category}</span>
          <h5 className="card-title my-1 fw-bold h6 text-truncate">{product.name}</h5>
          <p className="card-text text-gold fw-bold mb-0">₹{product.price}</p>
        </div>
      </div>
    </div>
  )
}

export default BangleCard
