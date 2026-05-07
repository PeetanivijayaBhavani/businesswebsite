import React from 'react'

const PrivacyPolicy = () => {
  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="display-4 mb-4 fw-bold text-royal-violet">Privacy Policy</h1>
          <p className="lead text-muted mb-5">Your privacy is important to us at Thread Bangles.</p>
          
          <section className="mb-5">
            <h3 className="text-gold mb-3">1. Information We Collect</h3>
            <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or sign up for our newsletter. This includes your name, email, shipping address, and payment information.</p>
          </section>

          <section className="mb-5">
            <h3 className="text-gold mb-3">2. How We Use Your Information</h3>
            <p>We use your information to process orders, communicate with you about your account, and send you promotional offers (if you've opted in). We do not sell your personal data to third parties.</p>
          </section>

          <section className="mb-5">
            <h3 className="text-gold mb-3">3. Data Security</h3>
            <p>We implement a variety of security measures to maintain the safety of your personal information. Your sensitive information is encrypted and transmitted via Secure Socket Layer (SSL) technology.</p>
          </section>

          <p className="mt-5 small text-muted">Last updated: May 2026</p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
