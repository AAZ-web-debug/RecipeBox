import { ArrowUp } from 'lucide-react'

import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  function handleBackToTop() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const homeLink = document.querySelector(
      '.site-header .brand',
    )

    homeLink?.focus({ preventScroll: true })

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__content">
          <div className="site-footer__identity">
            <div className="site-footer__brand">
              <span
                className="site-footer__logo"
                aria-hidden="true"
              />

              <span className="site-footer__name">
                RecipeBox
              </span>
            </div>

            <p className="site-footer__copyright">
              © {currentYear} Aditya Anand Zalke
            </p>
          </div>

          <button
            type="button"
            className="site-footer__back-to-top"
            onClick={handleBackToTop}
          >
            <span>Back to top</span>

            <ArrowUp
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer