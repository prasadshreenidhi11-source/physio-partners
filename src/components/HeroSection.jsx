import { useState } from 'react'
import './HeroSection.css'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Conditions', href: '#conditions', hasDropdown: true },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

const HIGHLIGHTS = [
  {
    title: 'Registered NDIS Provider',
    description: 'Quality-assured disability & physio care',
  },
  {
    title: 'Licences & Approvals',
    description: 'Fully accredited & compliant clinicians',
  },
  {
    title: 'Personalised Support',
    description: 'Tailored plans for your goals & pace',
  },
]

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <section className="pp-hero" id="home" aria-label="Hero section">
      {/* CARD: video + gradient + content (sits inside the white frame) */}
      <div className="pp-hero__card">
        <video
          className="pp-hero__video"
          src="/videos/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />

        <div className="pp-hero__content-layer">
          <div className="pp-hero__content">
            <div className="pp-hero__badge">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M13.5 2.5C8.5 2.5 4.5 5.5 3.5 11.5C3.5 11.5 6.5 12.5 10 10C12.5 8.2 13.5 5.5 13.5 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.5 13.5C4.5 10.5 6.5 8.5 9.5 6.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <span>Expert Physiotherapy &amp; NDIS Care</span>
            </div>

            <h1 className="pp-hero__title">
              Move Better,
              <br />
              Live Pain-Free
            </h1>

            <p className="pp-hero__subtitle">
              Personalised physiotherapy and NDIS support services designed to help you
              recover faster, build strength, and live with greater independence.
            </p>

            <div className="pp-hero__actions">
              <a href="#contact" className="pp-hero__btn pp-hero__btn--primary">
                <span>Book Appointment</span>
                <span className="pp-hero__btn-circle" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </a>

              <a href="#services" className="pp-hero__btn pp-hero__btn--secondary">
                <span className="pp-hero__play-icon" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3.5 2.5L9.5 6L3.5 9.5V2.5Z" fill="currentColor" />
                  </svg>
                </span>
                <span>Explore Our Services</span>
              </a>
            </div>
          </div>

          <div className="pp-hero__highlights" aria-label="Key highlights">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="pp-highlight">
                <span className="pp-highlight__circle" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="pp-highlight__text">
                  <span className="pp-highlight__title">{item.title}</span>
                  <span className="pp-highlight__desc">{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HEADER: sits on the white frame, ABOVE the card */}
      <header className="pp-header">
        <div className="pp-header__corner pp-header__corner--left">
          <a href="#home" className="pp-header__logo-link" aria-label="Physio Partners Home">
            <img src="/images/logo.svg" alt="Physio Partners" className="pp-header__logo" />
          </a>
        </div>

        <nav className="pp-header__nav" aria-label="Primary navigation">
          <ul className="pp-header__nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="pp-header__nav-item">
                <a
                  href={item.href}
                  className={`pp-header__nav-link${item.active ? ' is-active' : ''}`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <svg
                      className="pp-header__chevron"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 4.5L6 7.5L9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pp-header__corner pp-header__corner--right">
          <a href="#contact" className="pp-header__contact-btn">
            <span>Contact Us</span>
            <span className="pp-header__contact-icon" aria-hidden="true">
              <ArrowIcon />
            </span>
          </a>

          <button
            type="button"
            className="pp-header__menu-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="pp-header__menu-bar" />
            <span className="pp-header__menu-bar" />
            <span className="pp-header__menu-bar" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="pp-header__mobile-drawer" role="dialog" aria-label="Mobile navigation">
            <ul className="pp-header__mobile-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`pp-header__mobile-link${item.active ? ' is-active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="pp-header__contact-btn pp-header__contact-btn--mobile"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Contact Us</span>
              <span className="pp-header__contact-icon" aria-hidden="true">
                <ArrowIcon />
              </span>
            </a>
          </div>
        )}
      </header>
    </section>
  )
}
