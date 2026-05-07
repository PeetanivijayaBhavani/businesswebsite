import React from 'react'

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="position-relative">
              <img 
                src="/b1.png" 
                alt="Crafting Process" 
                className="img-fluid shadow-lg"
                style={{ borderLeft: '10px solid var(--royal-violet)', borderBottom: '10px solid var(--gold-metallic)' }}
              />
              <div className="position-absolute top-100 start-100 translate-middle bg-white p-4 shadow-lg d-none d-md-block">
                <h4 className="text-gold mb-0 fw-bold">100%</h4>
                <p className="text-muted small mb-0">Handmade</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <h6 className="text-gold text-uppercase fw-bold ls-2 mb-2">Our Legacy</h6>
            <h2 className="display-5 mb-4">The Art of Thread Work</h2>
            <p className="lead mb-4">We believe that jewelry is more than just an accessory; it's an expression of your soul and heritage.</p>
            <p className="text-muted mb-5">Each Thread Bangle is handcrafted by skilled artisans who have spent decades perfecting the art of silk thread wrapping and zardosi embroidery.</p>
            <div className="row g-4">
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <i className="bi bi-patch-check-fill text-gold fs-3 me-3"></i>
                  <div>
                    <h6 className="mb-0 fw-bold">Quality Material</h6>
                    <small className="text-muted">Premium Silk & Crystals</small>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <i className="bi bi-heart-fill text-emerald fs-3 me-3" style={{ color: 'var(--primary-emerald)' }}></i>
                  <div>
                    <h6 className="mb-0 fw-bold">Made with Love</h6>
                    <small className="text-muted">100% Handcrafted</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
