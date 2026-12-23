import { Link } from 'react-router-dom'
import { slides } from '../constants.jsx'
import SectionHeading from './SectionHeading.jsx'

function HeroSection() {
  return (
    <div
      className="carousel relative mx-auto h-[520px] w-full overflow-hidden bg-cream sm:h-[560px] lg:h-[620px]"
      role="region"
      aria-label="Featured images"
    >
      {slides.map((slide, index) => {
        const previousSlide = slides[(index - 1 + slides.length) % slides.length]
        const nextSlide = slides[(index + 1) % slides.length]

        return (
          <div
            key={slide.id}
            id={slide.id}
            className="carousel-item relative h-full w-full"
          >
            
            <img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#351a13]/70 via-[#351a13]/20 to-transparent sm:from-[#351a13]/60"></div>

          
            <div className="absolute left-5 right-5 top-[48%] z-10 max-w-[32rem] -translate-y-1/2 text-white sm:left-8 sm:right-auto md:left-[calc((100%-1280px)/2+32px)] lg:left-[calc((100%-1280px)/2+48px)]">

              <SectionHeading
                subtitle={slide.subtitle}
                title={slide.title}
                align="left"
                description={slide.description}
                theme="light"
                headingLevel={index === 0 ? "h1" : "h2"}
                className="text-white"
              />

              <Link
                to={slide.productId ? `/products/${slide.productId}` : "/products"}
                className="btn brand-btn mt-6 rounded-full px-6 py-3 text-sm font-semibold sm:text-base"
              >
                {slide.cta}
              </Link>

            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-5 left-5 right-5 z-20 flex justify-between sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2">
              <a
                href={`#${previousSlide.id}`}
                className="btn btn-circle"
                aria-label="Previous slide"
              >
                ❮
              </a>

              <a
                href={`#${nextSlide.id}`}
                className="btn btn-circle"
                aria-label="Next slide"
              >
                ❯
              </a>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default HeroSection