import React from 'react'

import Script from 'dangerous-html/react'

import './footer.css'

const Footer = (props) => {
  return (
    <div className="footer-container1">
      <footer className="footer-root">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand-col footer-column">
              <div className="footer-logo-wrap">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                  className="footer-brand-icon"
                >
                  <path
                    d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path d="m9 12l2 2l4-4"></path>
                </svg>
                <span className="footer-brand-name">STYGALL INSURANCE</span>
              </div>
              <p className="footer-brand-description section-content">
                Protecting your most valuable assets across Canada. We
                specialize in comprehensive property insurance tailored to your
                unique needs.
              </p>
              <div className="footer-socials">
                <a href="#">
                  <div aria-label="Facebook" className="footer-social-link">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M7 10v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3V3h-3a5 5 0 0 0-5 5v2z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div aria-label="LinkedIn" className="footer-social-link">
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
                        <path d="M8 11v5m0-8v.01M12 16v-5m4 5v-3a2 2 0 1 0-4 0"></path>
                        <path d="M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"></path>
                      </g>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
            <div className="footer-links-col footer-column">
              <h2 className="section-subtitle footer-col-title">
                Our Services
              </h2>
              <nav className="footer-nav">
                <ul className="footer-list">
                  <li className="footer-item">
                    <a href="Homepage">
                      <div className="footer-link">
                        <span>Home Insurance</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-item">
                    <a href="Homepage">
                      <div className="footer-link">
                        <span>Condo Insurance</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-item">
                    <a href="Homepage">
                      <div className="footer-link">
                        <span>Tenant Insurance</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-item">
                    <a href="Homepage">
                      <div className="footer-link">
                        <span>Property Coverage</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="footer-contact-col footer-column">
              <h2 className="section-subtitle footer-col-title">Contact Us</h2>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="footer-contact-icon"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                      <circle r="3" cx="12" cy="10"></circle>
                    </g>
                  </svg>
                  <span className="section-content">
                    69 Royal Manor Drive, St. Catharines, ON L2M 4L2
                  </span>
                </div>
                <div className="footer-contact-item">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="footer-contact-icon"
                  >
                    <path
                      d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <a href="tel:+19055550123">
                    <div className="footer-link">
                      <span>905-555-0123</span>
                    </div>
                  </a>
                </div>
                <div className="footer-contact-item">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    className="footer-contact-icon"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                      <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                    </g>
                  </svg>
                  <a href="mailto:info@stygallinsurance.agency?subject=">
                    <div className="footer-link">
                      <span>info@stygallinsurance.agency</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-legal">
              <p className="footer-copyright section-content">
                © 2026 STYGALL INSURANCE AGENCY INC. All Rights Reserved.
              </p>
            </div>
            <div className="footer-bottom-links">
              <a href="#">
                <div className="footer-link-sm">
                  <span>Privacy Policy</span>
                </div>
              </a>
              <a href="#">
                <div className="footer-link-sm">
                  <span>Terms of Service</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </footer>
      <div className="footer-container2">
        <div className="footer-container3">
          <Script
            html={`<script defer data-name="footer-animations">
(function(){
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    { threshold: 0.1 }
  )

  document.querySelectorAll(".footer-column").forEach((col, index) => {
    col.style.opacity = "0"
    col.style.transform = "translateY(20px)"
    col.style.transition = \`all 0.5s ease-out \${index * 0.1}s\`
    footerObserver.observe(col)
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
    </div>
  )
}

export default Footer
