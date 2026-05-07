import React from 'react'

const Contact = () => {
  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card border-0 shadow-lg overflow-hidden">
            <div className="row g-0">
              <div className="col-lg-5 bg-violet-gradient p-5 text-white">
                <h2 className="display-6 fw-bold mb-4">Contact Us</h2>
                <p className="mb-5 opacity-75">We'd love to hear from you! Whether you have a question about our bangles, shipping, or custom orders, our team is ready to help.</p>
                
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-gold p-3 rounded-circle me-3">
                    <i className="bi bi-geo-alt text-royal-violet"></i>
                  </div>
                  <span>123 Silk Street, Artisan District, India</span>
                </div>
                
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-gold p-3 rounded-circle me-3">
                    <i className="bi bi-envelope text-royal-violet"></i>
                  </div>
                  <span>bhavani@threadbangles.com</span>
                </div>
                
                <div className="d-flex align-items-center">
                  <div className="bg-gold p-3 rounded-circle me-3">
                    <i className="bi bi-telephone text-royal-violet"></i>
                  </div>
                  <span>+91 98765 43210</span>
                </div>
              </div>
              <div className="col-lg-7 p-5 bg-white">
                <form>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Full Name</label>
                    <input type="text" className="form-control p-3 border-gold" placeholder="Enter your name" />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Email Address</label>
                    <input type="email" className="form-control p-3 border-gold" placeholder="Enter your email" />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Message</label>
                    <textarea className="form-control p-3 border-gold" rows="5" placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" className="btn btn-premium w-100 py-3 shadow-lg">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
