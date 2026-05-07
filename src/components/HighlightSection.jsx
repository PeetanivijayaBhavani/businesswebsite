import React from 'react'

const HighlightSection = () => {
  return (
    <section className="highlight-section py-5 position-relative overflow-hidden text-center text-white" style={{ 
      background: 'linear-gradient(rgba(75, 0, 130, 0.95), rgba(75, 0, 130, 0.95)), url("/b3.png")',
      backgroundAttachment: 'fixed',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="container py-5 animate-fade-up">
        <h6 className="text-gold text-uppercase fw-bold ls-2 mb-3">The Signature Collection</h6>
        <h2 className="display-4 mb-4 fw-bold">Unique Handcrafted Designs <br/><span className="text-gold">Developed by Bhavani</span></h2>
        <div className="bg-gold mx-auto mb-5" style={{ height: '3px', width: '120px' }}></div>
        <p className="lead mx-auto" style={{ maxWidth: '800px', fontSize: '1.4rem' }}>
          Every piece is a masterpiece of precision, passion, and traditional artistry. 
          Experience the exclusivity of designs that are as unique as your style.
        </p>
        <div className="mt-5">
           <span className="badge border border-gold text-gold p-3 px-4 rounded-pill text-uppercase ls-2 shadow-lg">Authentic & One-of-a-kind</span>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100 opacity-5 pointer-events-none">
        <div className="position-absolute top-0 start-0 p-5 display-1 fw-bold">BHAVANI</div>
        <div className="position-absolute bottom-0 end-0 p-5 display-1 fw-bold">UNIQUE</div>
      </div>
    </section>
  )
}

export default HighlightSection
