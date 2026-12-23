import { slides } from '../constants.jsx'

function HeroSection() {
  return (
    <div
      className="carousel relative mx-auto mt-0 h-[500px] w-full overflow-hidden"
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
            {/* Background Image */}
            <img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

            {/* Left Aligned Text */}
            <div className="absolute left-8 md:left-16 lg:left-24 top-1/2 -translate-y-1/2 max-w-xl text-white z-10">

              <p className="mb-3 text-sm md:text-base uppercase tracking-[3px] font-medium">
                Everyday essentials, made with care.
              </p>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                Goods for the Home
                <br />
                {/* That Make Life Better   SEO stuff */}
              </h1>

              <p className="text-sm md:text-lg text-gray-200 mb-7 max-w-lg">
                Quality products for the Indian kitchen and home — a growing range, thoughtfully put together.
              </p>

              <a
                href="/contact"
                className="btn bg-amber-500 hover:bg-amber-600 text-black border-none rounded-full px-6 py-3 text-sm md:text-base font-semibold"
              >
                Explore Products
              </a>

            </div>

            {/* Navigation Arrows */}
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-20">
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