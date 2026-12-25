import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { slides } from '../constants.jsx'
import SectionHeading from './SectionHeading.jsx'

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const intervalRef = useRef(null)

  const startInterval = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length)
    }, 4500)
  }

  const stopInterval = () => {
    clearInterval(intervalRef.current)
  }

  // Start autoplay on mount, clean up on unmount
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    startInterval()
    return () => stopInterval()
  }, [])

  const showPreviousSlide = () => {
    setActiveIndex((i) => (i - 1 + slides.length) % slides.length)
    // Reset timer so the slide just chosen gets the full 4.5s
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startInterval()
    }
  }

  const showNextSlide = () => {
    setActiveIndex((i) => (i + 1) % slides.length)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startInterval()
    }
  }

  const goToSlide = (index) => {
    setActiveIndex(index)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      startInterval()
    }
  }

  return (
    <div
      className="relative mx-auto h-[520px] w-full overflow-hidden bg-cream sm:h-[560px] lg:h-[620px]"
      role="region"
      aria-label="Featured products"
      aria-roledescription="carousel"
      onMouseEnter={stopInterval}
      onMouseLeave={() => {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          startInterval()
        }
      }}
    >
      {/* Sliding strip — all slides side-by-side, strip translates on activeIndex change */}
      <div
        className="flex h-full"
        style={{
          width: `${slides.length * 100}%`,
          transform: `translateX(-${(activeIndex * 100) / slides.length}%)`,
          transition: 'transform 600ms cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'transform',
        }}
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex
          return (
            <div
              key={slide.id}
              className="relative h-full flex-shrink-0"
              style={{ width: `${100 / slides.length}%` }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#351a13]/75 via-[#351a13]/30 to-transparent sm:from-[#351a13]/65" />
              <div
                className="absolute left-5 right-5 top-[48%] z-10 max-w-[32rem] -translate-y-1/2 text-white sm:left-8 sm:right-auto md:left-[calc((100%-1280px)/2+32px)] lg:left-[calc((100%-1280px)/2+48px)]"
                style={{
                  opacity: isActive ? 1 : 0,
                  transition: isActive ? 'opacity 400ms ease 300ms' : 'opacity 150ms ease',
                }}
              >
                <SectionHeading
                  subtitle={slide.subtitle}
                  title={slide.title}
                  align="left"
                  description={slide.description}
                  theme="light"
                  headingLevel={index === 0 ? 'h1' : 'h2'}
                  className="text-white"
                />
                <Link
                  to={slide.productId ? `/products/${slide.productId}` : '/products'}
                  className="btn brand-btn mt-6 rounded-full px-6 py-3 text-sm font-semibold sm:text-base"
                  tabIndex={isActive ? 0 : -1}
                >
                  {slide.cta}
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Prev / Next buttons */}
      <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2">
        <button
          type="button"
          className="btn btn-circle border-white/40 bg-black/20 text-white backdrop-blur-sm hover:bg-black/40"
          aria-label="Previous slide"
          onClick={showPreviousSlide}
        >
          ❮
        </button>
        <button
          type="button"
          className="btn btn-circle border-white/40 bg-black/20 text-white backdrop-blur-sm hover:bg-black/40"
          aria-label="Next slide"
          onClick={showNextSlide}
        >
          ❯
        </button>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-8">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === activeIndex ? 'w-8 bg-white' : 'w-2.5 bg-white/55 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSection
