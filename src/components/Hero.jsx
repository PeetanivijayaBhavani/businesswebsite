import React from 'react'

const Hero = () => {
  return (
    <section className="hero-section overflow-hidden position-relative" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, var(--lavender-white) 0%, #F3E5F5 100%)' }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 animate-fade-up">
            <h6 className="text-gold text-uppercase fw-bold mb-3 ls-2">Handcrafted Masterpieces</h6>
            <h1 className="display-1 mb-4" style={{ fontFamily: 'Playfair Display', fontWeight: 800, color: 'var(--royal-violet)' }}>Silk <span className="text-gold">Royalty</span></h1>
            <p className="lead mb-5 text-muted" style={{ fontSize: '1.25rem' }}>Experience the ultimate fusion of tradition and luxury. Our handcrafted silk thread bangles are designed for those who appreciate the finer things in life.</p>
            <div className="d-flex gap-4">
              <a href="#collections" className="btn btn-premium shadow-lg">Explore Collection</a>
              <a href="#about" className="btn btn-outline-dark rounded-pill px-4 py-3 text-uppercase fw-bold ls-1">The Story</a>
            </div>
          </div>
          <div className="col-lg-6 mt-5 mt-lg-0 text-center position-relative">
            <div className="hero-img-container p-4 animate-float">
              <div className="rounded-circle p-2 shadow-lg" style={{ background: 'white', border: '2px solid var(--orchid-violet)' }}>
                <img 
                  src="/b1.png" 
                  alt="Premium Bangle" 
                  className="img-fluid rounded-circle" 
                  style={{ width: '480px', height: '480px', objectFit: 'cover', border: '8px solid var(--gold-metallic)' }}
                />
              </div>
              <div className="position-absolute top-0 end-0 bg-gold text-white p-3 rounded-circle shadow-lg animate-pulse" style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                NEW
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Blur Orbs */}
      <div className="position-absolute top-0 start-0 translate-middle bg-gold opacity-10 rounded-circle" style={{ width: '400px', height: '400px', filter: 'blur(100px)' }}></div>
      <div className="position-absolute bottom-0 end-0 translate-middle-x bg-orchid opacity-30 rounded-circle" style={{ width: '600px', height: '600px', filter: 'blur(120px)', background: 'var(--orchid-violet)' }}></div>
    </section>
  )
}

export default Hero
