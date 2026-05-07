import React from 'react'

const Terms = () => {
  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="display-4 mb-4 fw-bold text-royal-violet">Terms & Conditions</h1>
          <p className="lead text-muted mb-5">By using our website, you agree to the following terms.</p>
          
          <section className="mb-5">
            <h3 className="text-gold mb-3">1. Use of Website</h3>
            <p>You agree to use Thread Bangles website only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the site.</p>
          </section>

          <section className="mb-5">
            <h3 className="text-gold mb-3">2. Intellectual Property</h3>
            <p>All designs, images, and content on this website are the property of Bhavani's Thread Bangles and are protected by intellectual property laws.</p>
          </section>

          <section className="mb-5">
            <h3 className="text-gold mb-3">3. Product Accuracy</h3>
            <p>Since our products are handcrafted, slight variations in color and design may occur. These are not defects but a hallmark of authentic handmade artistry.</p>
          </section>

          <p className="mt-5 small text-muted">Last updated: May 2026</p>
        </div>
      </div>
    </div>
  )
}

export default Terms
