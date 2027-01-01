import ThemeToggle from './ThemeToggle'
import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__bar">
          <a
            href="/"
            className="brand"
            aria-label="RecipeBox home"
          >
            <span
              className="brand__logo"
              aria-hidden="true"
            />

            <span className="brand__name">
              RecipeBox
            </span>
          </a>

          <div className="site-header__actions">
            <ThemeToggle />
          </div>
        </div>

        <div className="hero">
          <div className="hero__media" aria-hidden="true">
            <img
              className="hero__image"
              src="/images/hero.webp"
              alt=""
              width="2172"
              height="724"
              fetchPriority="high"
            />
          </div>

          <div className="hero__content">
            <h1 className="hero__title">
              <span>Good food.</span>
              <em>Beautifully planned.</em>
            </h1>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header