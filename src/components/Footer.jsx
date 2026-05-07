import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-5 mb-5">
          <div className="col-lg-4">
            <h3 className="text-gold mb-4 display-font">THREAD BANGLES</h3>
            <p className="text-muted pe-lg-5">Bringing you the finest handcrafted silk thread jewelry since 2024. Elevate your style with our premium collections.</p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white fs-5"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-whatsapp"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-pinterest"></i></a>
            </div>
          </div>
          <div className="col-lg-2 col-md-4">
            <h6 className="text-uppercase fw-bold mb-4 ls-1">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-muted text-decoration-none small hover-gold transition">Home</Link></li>
              <li className="mb-2"><a href="#collections" className="text-muted text-decoration-none small hover-gold transition">Collections</a></li>
              <li className="mb-2"><Link to="/new-arrivals" className="text-muted text-decoration-none small hover-gold transition">New Arrivals</Link></li>
              <li className="mb-2"><Link to="/terms" className="text-muted text-decoration-none small hover-gold transition">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-4">
            <h6 className="text-uppercase fw-bold mb-4 ls-1">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/privacy" className="text-muted text-decoration-none small hover-gold transition">Privacy Policy</Link></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none small hover-gold transition">Shipping Info</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none small hover-gold transition">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4">
            <h6 className="text-uppercase fw-bold mb-4 ls-1">Join Our Newsletter</h6>
            <p className="text-muted small mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="input-group mb-3">
              <input type="text" className="form-control rounded-0 bg-transparent text-white border-secondary" placeholder="Email Address" />
              <button className="btn btn-premium btn-sm" type="button">Subscribe</button>
            </div>
          </div>
        </div>
        <hr className="border-secondary opacity-25" />
        <div className="text-center mt-4">
          <p className="text-muted small mb-0">&copy; 2024 Thread Bangles. All rights reserved. Designed for Elegance.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
