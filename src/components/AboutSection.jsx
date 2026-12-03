import { useEffect, useRef, useState } from 'react'
import './AboutSection.css'

const ACTIONS = [
  {
    id: 'book',
    title: 'Book an Appointment',
    description: 'Find a suitable time at one of our locations.',
    cta: 'Book Online Now',
    href: '#contact',
    positionClass: 'pp-about__action--top-left',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'refer',
    title: 'Refer Someone',
    description: 'Submit a referral for yourself or someone else.',
    cta: 'Provide a Referral',
    href: '#contact',
    positionClass: 'pp-about__action--mid-right',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    description: 'Our team is here to help.',
    cta: 'Send Us a Message',
    href: '#contact',
    positionClass: 'pp-about__action--bottom-left',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]

const LEAVES = [
  {
    id: 'l1',
    d: 'M16 26C26 15 39 17 44 25C35 33 22 32 16 26Z',
    vein: 'M16 26C25 24 34 24 42 25',
    origin: '16px 26px',
    fill: '#68C5A8',
    opacity: 0.78,
  },
  {
    id: 'l2',
    d: 'M68 44C66 29 77 19 86 23C88 36 79 45 68 44Z',
    vein: 'M68 44C74 36 79 30 85 24',
    origin: '68px 44px',
    fill: '#68C5A8',
    opacity: 0.62,
  },
  {
    id: 'l3',
    d: 'M102 60C87 62 79 73 83 82C96 80 104 71 102 60Z',
    vein: 'M102 60C95 67 89 74 84 80',
    origin: '102px 60px',
    fill: '#103F35',
    opacity: 0.32,
  },
  {
    id: 'l4',
    d: 'M130 68C128 52 137 42 146 46C148 58 141 67 130 68Z',
    vein: 'M130 68C136 59 140 53 145 47',
    origin: '130px 68px',
    fill: '#B51F45',
    opacity: 0.72,
  },
  {
    id: 'l5',
    d: 'M82 94C69 94 60 103 63 111C74 111 82 104 82 94Z',
    vein: 'M82 94C75 99 69 104 64 109',
    origin: '82px 94px',
    fill: '#B51F45',
    opacity: 0.56,
  },
  {
    id: 'l6',
    d: 'M172 80C166 65 173 53 183 55C189 67 183 78 172 80Z',
    vein: 'M172 80C176 70 179 63 182 56',
    origin: '172px 80px',
    fill: '#68C5A8',
    opacity: 0.84,
  },
  {
    id: 'l7',
    d: 'M202 82C200 97 208 108 217 104C221 91 213 82 202 82Z',
    vein: 'M202 82C207 90 211 97 215 102',
    origin: '202px 82px',
    fill: '#68C5A8',
    opacity: 0.68,
  },
  {
    id: 'l8',
    d: 'M246 76C240 59 249 45 261 48C265 64 259 74 246 76Z',
    vein: 'M246 76C251 65 255 57 260 49',
    origin: '246px 76px',
    fill: '#68C5A8',
    opacity: 0.8,
  },
  {
    id: 'l9',
    d: 'M282 84C288 69 301 65 307 74C301 86 291 89 282 84Z',
    vein: 'M282 84C291 79 298 77 305 74',
    origin: '282px 84px',
    fill: '#103F35',
    opacity: 0.34,
  },
  {
    id: 'l10',
    d: 'M318 98C324 83 337 81 343 90C337 102 327 105 318 98Z',
    vein: 'M318 98C327 94 334 92 341 90',
    origin: '318px 98px',
    fill: '#68C5A8',
    opacity: 0.74,
  },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))

function BotanicalBranch({ className, progress }) {
  const stemLength = 380
  const twigLength = 80
  const branchProgress = clamp01(progress / 0.5)
  const twigProgress = clamp01((progress - 0.15) / 0.35)

  return (
    <svg
      className={className}
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main curved branch */}
      <path
        d="M16 26C92 44 142 90 218 80C272 73 308 94 352 116"
        stroke="#103F35"
        strokeOpacity="0.32"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeDasharray={stemLength}
        strokeDashoffset={stemLength * (1 - branchProgress)}
      />
      {/* Secondary twig */}
      <path
        d="M136 70C120 84 102 90 82 94"
        stroke="#103F35"
        strokeOpacity="0.24"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray={twigLength}
        strokeDashoffset={twigLength * (1 - twigProgress)}
      />
      {/* Leaves & veins */}
      {LEAVES.map((leaf, idx) => {
        const start = 0.18 + idx * 0.055
        const leafScale = clamp01((progress - start) / 0.24)
        const veinProgress = clamp01((progress - (start + 0.14)) / 0.22)
        const veinLength = 36

        return (
          <g
            key={leaf.id}
            style={{
              transform: `scale(${leafScale})`,
              transformOrigin: leaf.origin,
              opacity: leafScale > 0.02 ? 1 : 0,
            }}
          >
            <path d={leaf.d} fill={leaf.fill} fillOpacity={leaf.opacity} />
            <path
              d={leaf.vein}
              stroke="#FFFFFF"
              strokeOpacity="0.72"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeDasharray={veinLength}
              strokeDashoffset={veinLength * (1 - veinProgress)}
            />
          </g>
        )
      })}
    </svg>
  )
}

export default function AboutSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [scrollProgress, setScrollProgress] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 1
      : 0
  )

  useEffect(() => {
    const node = sectionRef.current
    if (!node || isVisible) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return

    let rafId = null

    const updateProgress = () => {
      rafId = null
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight || 900
      // 0 when section top enters bottom of viewport; 1 when section reaches comfortable reading position
      const raw = (vh - rect.top) / (vh * 0.85)
      setScrollProgress(clamp01(raw))
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <section
      className={`pp-about${isVisible ? ' is-visible' : ''}`}
      id="about"
      ref={sectionRef}
      aria-label="About Us"
    >
      <BotanicalBranch
        className="pp-about__branch pp-about__branch--top-left"
        progress={scrollProgress}
      />
      <BotanicalBranch
        className="pp-about__branch pp-about__branch--bottom-right"
        progress={scrollProgress}
      />

      <div className="pp-about__container">
        <div className="pp-about__content">
          <div className="pp-about__label">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M13.5 2.5C8.5 2.5 4.5 5.5 3.5 11.5C3.5 11.5 6.5 12.5 10 10C12.5 8.2 13.5 5.5 13.5 2.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3.5 13.5C4.5 10.5 6.5 8.5 9.5 6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>About Us</span>
          </div>

          <h2 className="pp-about__heading">
            We offer rehabilitation for all specialty areas,{' '}
            <span className="pp-about__heading-accent">chest physiotherapy</span>, home and
            mobile services, <span className="pp-about__heading-accent">NDIS.</span>
          </h2>

          <p className="pp-about__description">
            As a multidisciplinary team of clinical experts, we provide caring and individualised
            interventions to help you improve and recover holistically. And we make it fun and
            engaging!
          </p>

          <p className="pp-about__supporting">
            Through compassionate care and personalised rehabilitation, we empower you to build
            strength and live with greater independence.
          </p>

          <a href="#services" className="pp-about__cta">
            <span>Discover Our Approach</span>
            <span className="pp-about__cta-circle" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>

        <div className="pp-about__media">
          <div className="pp-about__video-frame">
            

<video
  className="pp-about__video"
  src="/videos/about.mp4"
  muted
  playsInline
  preload="metadata"
  onMouseEnter={(e) => {
    if (e.currentTarget.paused && e.currentTarget.currentTime === 0) {
      e.currentTarget.play()
    }
  }}
/>


          </div>

          <div className="pp-about__actions">
            {ACTIONS.map((action, index) => (
              <a
                key={action.id}
                href={action.href}
                className={`pp-about__action ${action.positionClass}`}
                style={{ '--stagger': `${index * 150 + 180}ms` }}
              >
                <span className="pp-about__action-icon">{action.icon}</span>
                <span className="pp-about__action-body">
                  <span className="pp-about__action-title">{action.title}</span>
                  <span className="pp-about__action-desc">{action.description}</span>
                  <span className="pp-about__action-cta">
                    {action.cta}
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d="M3 7h8M8 4l3 3-3 3"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
