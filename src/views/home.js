import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container1">
      <Helmet>
        <title>Clean Squeaky Louse</title>
        <meta property="og:title" content="Clean Squeaky Louse" />
        <link
          rel="canonical"
          href="https://clean-squeaky-louse-u95lwx.teleporthq.app/"
        />
        <meta
          property="og:url"
          content="https://clean-squeaky-louse-u95lwx.teleporthq.app/"
        />
      </Helmet>
      <Navigation></Navigation>
      <main className="stygall-page">
        <section className="hero-intro">
          <div className="hero-intro__media">
            <img
              alt="Modern Canadian residential property"
              src="https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
              className="hero-intro__image"
            />
            <div className="hero-intro__overlay"></div>
          </div>
          <div className="hero-intro__container">
            <div className="hero-intro__content">
              <h1 className="hero-title">STYGALL INSURANCE AGENCY INC</h1>
              <p className="hero-subtitle">
                Comprehensive property insurance solutions tailored for the
                Canadian landscape. Protecting your most valuable assets with
                precision and trust.
              </p>
              <div className="hero-intro__actions">
                <a href="#quote">
                  <div className="btn btn-lg btn-primary">
                    <span>Request a Quote</span>
                  </div>
                </a>
                <a href="#about">
                  <div className="btn-outline btn btn-lg">
                    <span>Learn More</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="about-property">
          <div className="about-property__container">
            <div className="about-property__header">
              <h2 className="section-title">
                Understanding Property Insurance in Canada
              </h2>
              <p className="section-content">
                Property insurance is a vital safeguard for Canadian homeowners
                and landlords, providing financial security against the
                unexpected.
              </p>
            </div>
            <div className="about-property__grid">
              <div className="about-property__column">
                <div className="about-property__icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">What it Covers</h3>
                <p className="section-content">
                  Beyond just the physical structure, Canadian property
                  insurance protects your personal belongings, detached
                  buildings, and provides liability coverage for accidents on
                  your premises.
                </p>
              </div>
              <div className="about-property__column">
                <div className="about-property__icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      <path d="m9 12l2 2l4-4"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Who it&apos;s For</h3>
                <p className="section-content">
                  Whether you are a first-time homeowner, a seasoned landlord
                  managing multiple units, or a tenant looking to protect your
                  contents, our policies are designed for every stage of
                  property ownership.
                </p>
              </div>
              <div className="about-property__column">
                <div className="about-property__icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-8 9V2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="section-subtitle">Why it Matters</h3>
                <p className="section-content">
                  In a climate with unpredictable weather and rising
                  reconstruction costs, having robust coverage ensures that a
                  disaster doesn&apos;t lead to financial ruin. We help you
                  recover faster.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="coverage-highlights">
          <div className="coverage-highlights__container">
            <div className="coverage-highlights__header">
              <h2 className="section-title">Key Coverage Features</h2>
              <p className="section-content">
                Essential protection layers included in every comprehensive
                Canadian property policy.
              </p>
            </div>
            <div className="coverage-highlights__grid">
              <div className="coverage-highlights__item">
                <div className="coverage-highlights__item-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Dwelling Protection</h3>
                <p className="section-content">
                  Covers the physical structure of your home against fire, wind,
                  and other insured perils.
                </p>
              </div>
              <div className="coverage-highlights__item">
                <div className="coverage-highlights__item-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="section-subtitle">Personal Contents</h3>
                <p className="section-content">
                  Safeguards your furniture, electronics, and clothing whether
                  they are at home or with you.
                </p>
              </div>
              <div className="coverage-highlights__item">
                <div className="coverage-highlights__item-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      <path d="M6.376 18.91a6 6 0 0 1 11.249.003"></path>
                      <circle r="4" cx="12" cy="11"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Liability Coverage</h3>
                <p className="section-content">
                  Provides legal defense and settlement costs if someone is
                  injured on your property.
                </p>
              </div>
              <div className="coverage-highlights__item">
                <div className="coverage-highlights__item-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M16 5H3m8 7H3m13 7H3m12.5-9.5l5 5m0-5l-5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="section-subtitle">Additional Living Expenses</h3>
                <p className="section-content">
                  Pays for hotel and food costs if your home becomes
                  uninhabitable due to a covered claim.
                </p>
              </div>
              <div className="coverage-highlights__item">
                <div className="coverage-highlights__item-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12h6m-3-3v6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="section-subtitle">Extended Water Damage</h3>
                <p className="section-content">
                  Optional protection for sewer backup and overland flooding,
                  essential for many regions.
                </p>
              </div>
              <div className="coverage-highlights__item">
                <div className="coverage-highlights__item-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                      <path d="m9 12l2 2l4-4"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Guaranteed Replacement</h3>
                <p className="section-content">
                  Ensures your home is rebuilt to its original standard, even if
                  costs exceed policy limits.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="process-steps">
          <div className="process-steps__container">
            <div className="process-steps__header">
              <h2 className="section-title">Our Simple Process</h2>
              <p className="section-content">
                Securing your property shouldn&apos;t be complicated. We guide
                you through every phase.
              </p>
            </div>
            <div className="process-steps__track">
              <div className="process-steps__item">
                <div className="process-steps__number">
                  <span>01</span>
                </div>
                <h3 className="section-subtitle">Get a Quote</h3>
                <p className="section-content">
                  Provide basic property details to receive a customized
                  coverage estimate.
                </p>
              </div>
              <div className="process-steps__item">
                <div className="process-steps__number">
                  <span>02</span>
                </div>
                <h3 className="section-subtitle">Secure Purchase</h3>
                <p className="section-content">
                  Review your policy options and finalize your protection plan
                  with ease.
                </p>
              </div>
              <div className="process-steps__item">
                <div className="process-steps__number">
                  <span>03</span>
                </div>
                <h3 className="section-subtitle">Active Protection</h3>
                <p className="section-content">
                  Enjoy peace of mind with 24/7 support and ongoing risk
                  management.
                </p>
              </div>
              <div className="process-steps__item">
                <div className="process-steps__number">
                  <span>04</span>
                </div>
                <h3 className="section-subtitle">Annual Renewal</h3>
                <p className="section-content">
                  We review your coverage annually to ensure it adapts to your
                  changing needs.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="testimonials-rail">
          <div className="testimonials-rail__header">
            <h2 className="section-title">Trusted by Canadians</h2>
            <p className="section-content">
              Join the thousands who rely on STYGALL INSURANCE AGENCY INC for
              their peace of mind.
            </p>
          </div>
          <div className="testimonials-rail__scroller">
            <div className="testimonials-rail__card">
              <div className="testimonials-rail__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <p className="section-content">
                &quot;The team at Stygall made the transition to my new home
                seamless. Their knowledge of Ontario property laws is
                unmatched.&quot;
              </p>
              <span className="testimonials-rail__author">
                James R., Toronto
              </span>
            </div>
            <div className="testimonials-rail__card">
              <div className="testimonials-rail__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <p className="section-content">
                &quot;As a landlord, I need reliability. Stygall provides
                comprehensive coverage that gives me and my tenants total
                confidence.&quot;
              </p>
              <span className="testimonials-rail__author">
                Sarah L., St. Catharines
              </span>
            </div>
            <div className="testimonials-rail__card">
              <div className="testimonials-rail__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <p className="section-content">
                &quot;Excellent service and very competitive rates. They
                actually took the time to explain what my policy does and
                doesn&apos;t cover.&quot;
              </p>
              <span className="testimonials-rail__author">
                Robert M., Hamilton
              </span>
            </div>
            <div className="testimonials-rail__card">
              <div className="testimonials-rail__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <p className="section-content">
                &quot;Fast claims processing and empathetic staff. They turned a
                stressful situation into a manageable one.&quot;
              </p>
              <span className="testimonials-rail__author">
                Linda K., Niagara Falls
              </span>
            </div>
          </div>
        </section>
        <section id="quote" className="get-quote">
          <div className="get-quote__container">
            <div className="get-quote__card">
              <div className="get-quote__info">
                <h2 className="section-title">
                  Ready to Protect Your Property?
                </h2>
                <p className="section-content">
                  Contact STYGALL INSURANCE AGENCY INC today for a personalized
                  quote or to learn more about our Canadian property insurance
                  options.
                </p>
                <div className="get-quote__contact-details">
                  <p className="section-content">
                    <span className="home-text7">
                      STYGALL INSURANCE AGENCY INC
                    </span>
                  </p>
                  <p className="section-content">
                    69 Royal Manor Drive, St. Catharines, ON L2M 4L2
                  </p>
                  <p className="section-content">
                    Email: info@stygallinsurance.agency
                  </p>
                  <p className="section-content">2026 All Rights Reserved.</p>
                </div>
              </div>
              <form
                action="/submit"
                method="POST"
                data-form-id="23ba2dbb-018d-4d58-902a-bede4027430c"
                className="get-quote__form"
              >
                <div className="get-quote__field">
                  <input
                    type="text"
                    id="thq_textinput_RBKQ"
                    name="textinput"
                    required="true"
                    placeholder="Full Name"
                    data-form-field-id="thq_textinput_RBKQ"
                    className="get-quote__input"
                  />
                </div>
                <div className="get-quote__field">
                  <input
                    type="email"
                    id="thq_textinput_S6pH"
                    name="textinput"
                    required="true"
                    placeholder="Email Address"
                    data-form-field-id="thq_textinput_S6pH"
                    className="get-quote__input"
                  />
                </div>
                <div className="get-quote__field">
                  <textarea
                    id="thq_textarea_s9fE"
                    name="textarea"
                    required="true"
                    placeholder="Tell us about your property"
                    data-form-field-id="thq_textarea_s9fE"
                    className="get-quote__input get-quote__textarea"
                  ></textarea>
                </div>
                <button
                  id="thq_button_Dgec"
                  name="button"
                  type="submit"
                  data-form-field-id="thq_button_Dgec"
                  className="btn btn-lg btn-primary"
                >
                  Request My Quote
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <div className="home-container2">
        <div className="home-container3">
          <Script
            html={`<script defer data-name="stygall-interactions">
(function(){
  // Parallax effect for the hero image
  window.addEventListener("scroll", () => {
    const heroImage = document.querySelector(".hero-intro__image")
    if (heroImage) {
      const scrollPos = window.pageYOffset
      heroImage.style.transform = \`translateY(\${scrollPos * 0.3}px)\`
    }
  })

  // Simple reveal animation for coverage items
  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  document.querySelectorAll(".coverage-highlights__item").forEach((item) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(20px)"
    item.style.transition = "all 0.6s ease-out"
    observer.observe(item)
  })

  // Form handling (UX Enhancement only)
  const quoteForm = document.querySelector(".get-quote__form")
  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      // Native submission happens unless we prevent it,
      // but we can add a visual success indicator here if needed.
      const btn = quoteForm.querySelector(".btn")
      btn.textContent = "Sending Request..."
      btn.style.opacity = "0.7"
      btn.disabled = true
    })
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <a href="https://play.teleporthq.io/signup">
        <div aria-label="Sign up to TeleportHQ" className="home-container4">
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="home-icon47"
          >
            <path
              d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
              fill="#B23ADE"
            ></path>
            <path
              d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
              fill="#FF5C5C"
            ></path>
            <path
              d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
              fill="#2874DE"
            ></path>
          </svg>
          <span className="home-text8">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default Home
