import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { links } from '../constants.jsx'
import logo from '../assets/rrico-logo.png'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
          <ul className="menu menu-horizontal gap-1 px-1">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `brand-link rounded-full px-4 py-2 text-sm font-semibold ${isActive ? 'bg-cream text-brand-orange' : 'text-brown'}`
                  }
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
            className="hidden text-sm font-semibold text-brown sm:inline-flex"
          >
            Get Quote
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
        className={`absolute left-0 right-0 top-full border-t border-[#4b281e]/10 bg-ivory p-3 shadow-[0_12px_24px_rgba(75,40,30,.08)] lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`}
      >
        <ul className="menu w-full">
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => isActive ? 'active' : ''}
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
