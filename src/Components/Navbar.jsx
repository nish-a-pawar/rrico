import { useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { links } from '../constants.jsx'
import logo from '../assets/rrico-logo.png'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navListRef = useRef(null)
  const [activeIndicator, setActiveIndicator] = useState(null)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const updateActiveIndicator = () => {
      const navList = navListRef.current
      const activeLink = navList?.querySelector('[aria-current="page"]')

      if (!navList || !activeLink) {
        setActiveIndicator(null)
        return
      }

      const navBounds = navList.getBoundingClientRect()
      const linkBounds = activeLink.getBoundingClientRect()
      setActiveIndicator(
        `translateX(${linkBounds.left - navBounds.left + linkBounds.width / 2 - 10}px)`,
      )
    }

    updateActiveIndicator()
    window.addEventListener('resize', updateActiveIndicator)
    return () => window.removeEventListener('resize', updateActiveIndicator)
  }, [pathname])

  return (
    <header className="relative z-50 w-full border-b border-[#4b281e]/10 bg-ivory">
      <div className="navbar mx-auto max-w-7xl px-5 sm:px-8">
        <div className="navbar-start">
          <NavLink to="/" end className="brand-link flex items-center gap-3" aria-label="RRICO home">
            <img src={logo} alt="" className="h-12 w-12 object-contain" />
            <span className="brand-serif text-xl font-semibold text-brown">RRICO</span>
          </NavLink>
        </div>

        <nav aria-label="Main navigation" className="navbar-center hidden lg:flex">
          <ul ref={navListRef} className="relative flex h-full items-center gap-7">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-2 left-0 h-0.5 w-5 rounded-full bg-brand-orange transition-[transform,opacity] duration-300 ease-out ${
                activeIndicator ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transform: activeIndicator ?? undefined }}
            />
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className="navbar-link brand-link inline-flex items-center py-5 text-sm font-semibold tracking-wide text-brown"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-end gap-2">
          <NavLink
            to="/contact"
            className="brand-link group hidden items-center gap-1 text-sm font-semibold tracking-wide text-brown sm:inline-flex"
          >
            Get Quote
            <ArrowUpRight className="h-4 w-4 text-brand-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </NavLink>
          <button
            type="button"
            className="btn btn-ghost btn-square lg:hidden"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`absolute left-0 right-0 top-full border-t border-[#4b281e]/10 bg-ivory px-5 py-4 shadow-[0_12px_24px_rgba(75,40,30,.08)] lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`}
      >
        <ul className="mx-auto grid max-w-7xl gap-1">
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className="mobile-nav-link brand-link block border-b border-[#4b281e]/10 py-3 text-sm font-semibold text-brown last:border-0"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
