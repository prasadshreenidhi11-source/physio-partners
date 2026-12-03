import { useEffect, useRef, useState } from 'react'
import './HeroSection.css'

const NAV_ITEMS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Conditions', href: '#conditions', hasDropdown: true },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

// Configurable patient count — update this when a verified figure is available
const VERIFIED_PATIENT_COUNT = 2500

const STATS = [
  {
    id: 'experience',
    target: 70,
    suffix: '+',
    label: 'Years of Combined Experience',
    accent: 'sage',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    id: 'locations',
    target: 4,
    suffix: '',
    label: 'Branches Across Australia',
    accent: 'teal',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: 'patients',
    target: VERIFIED_PATIENT_COUNT,
    suffix: '+',
    label: 'Patients Supported',
    accent: 'coral',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'services',
    target: 6,
    suffix: '+',
    label: 'Integrated Service Streams',
    accent: 'gold',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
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

function useCountUp(targets, duration = 2000) {
  const [counts, setCounts] = useState(() => targets.map(() => 0))
  const hasAnimatedRef = useRef(false)
  const targetsRef = useRef(targets)
  const containerRef = useRef(null)

  useEffect(() => {
    const node = containerRef.current
    if (!node || hasAnimatedRef.current) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = null

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry?.isIntersecting || hasAnimatedRef.current) return

        hasAnimatedRef.current = true
        observer.disconnect()

        if (prefersReducedMotion) {
          setCounts(targetsRef.current)
          return
        }

        const startTime = performance.now()
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

        const step = (now) => {
          const elapsed = Math.max(0, now - startTime)
          const progress = Math.min(elapsed / duration, 1)
          const eased = easeOutCubic(progress)

          setCounts(targetsRef.current.map((target) => Math.round(target * eased)))

          if (progress < 1) {
            rafId = requestAnimationFrame(step)
          }
        }

        rafId = requestAnimationFrame(step)
      },
      { threshold: 0.25 }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [duration])

  return { counts, containerRef }
}

export default function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { counts, containerRef } = useCountUp(
    STATS.map((s) => s.target),
    2000
  )

  return (
    <>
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
              <span className="pp-hero__title-rays" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M18 4L15 11M10 9L4 6M11 16L4 18" stroke="#F4C95D" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="pp-hero__title-line">Move Better,</span>
              
<span className="pp-hero__title-heart" aria-hidden="true">
  <svg width="30" height="28" viewBox="0 0 32 30" fill="none">
    <path
      d="M16 26.5C16 26.5 4 19 4 10.5C4 6.5 7.2 3.5 11 3.5C13.4 3.5 15.2 4.8 16 6.5C16.8 4.8 18.6 3.5 21 3.5C24.8 3.5 28 6.5 28 10.5C28 19 16 26.5 16 26.5Z"
      stroke="#B51F45"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>

              <span className="pp-hero__title-accent">
                Live Pain-Free
                <svg
                  className="pp-hero__title-underline"
                  viewBox="0 0 260 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11.5C68 4.5 178 2.5 257 8.5"
                    stroke="#B51F45"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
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

          <div className="pp-hero__ndis-badge">
            <img
              src="/images/ndis.png"
              alt="NDIS"
              className="pp-hero__ndis-img"
            />
            <span className="pp-hero__ndis-text">
              Registered
              <br />
              NDIS Provider
            </span>
          </div>

          <div
            className="pp-stats"
            ref={containerRef}
            aria-label="Physio Partners impact statistics"
          >
            <div className="pp-stats__grid">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`pp-stat pp-stat--${stat.accent}`}
                >
                  <div className="pp-stat__icon">{stat.icon}</div>
                  <div className="pp-stat__body">
                    <div className="pp-stat__value">
                      {counts[idx].toLocaleString()}
                      {stat.suffix}
                    </div>
                    <p className="pp-stat__label">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle decorative elements */}
        <svg className="pp-hero__deco-heart-right" width="28" height="26" viewBox="0 0 32 30" fill="none" aria-hidden="true">
          <path
            d="M16 26.5C16 26.5 4 19 4 10.5C4 6.5 7.2 3.5 11 3.5C13.4 3.5 15.2 4.8 16 6.5C16.8 4.8 18.6 3.5 21 3.5C24.8 3.5 28 6.5 28 10.5C28 19 16 26.5 16 26.5Z"
            stroke="#68C5A8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
    </>
  )
}
