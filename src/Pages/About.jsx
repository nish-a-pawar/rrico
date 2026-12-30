import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Target,
  Eye,
  Leaf,
  ShieldCheck,
  Users,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import logo from '../assets/rrico-logo.png'
import heroImg from '../assets/hero.png'
import slider1 from '../assets/slider1.png'
import slider2 from '../assets/slider2.png'
import slider3 from '../assets/slider3.png'
import slider4 from '../assets/slider4.png'

// ─── Scroll reveal hook ────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── Data ──────────────────────────────────────────────────────
const values = [
  {
    icon: Leaf,
    title: 'Purity First',
    description:
      'Every product we bring to market is sourced with care — no fillers, no shortcuts, nothing that compromises quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Quality',
    description:
      'We hold our range to consistent standards so every household gets the same dependable product, every time.',
  },
  {
    icon: Users,
    title: 'People Over Profit',
    description:
      'RRICO was built for real families. Fair pricing, honest labelling, and direct enquiry — always.',
  },
  {
    icon: Sparkles,
    title: 'Everyday Excellence',
    description:
      'From spices to home fragrance, we believe the ordinary things in life deserve extraordinary care.',
  },
]

const galleryImages = [
  { src: slider1, alt: 'RRICO product range overview' },
  { src: slider2, alt: 'Fresh turmeric powder' },
  { src: slider3, alt: 'Golden raisins in a bowl' },
  { src: slider4, alt: 'Room freshener on counter' },
]

// ─── Component ─────────────────────────────────────────────────
function About() {
  useReveal()

  return (
    <main className="bg-ivory">

      {/* ── 1. Hero Banner ─────────────────────────────────────── */}
      <section className="relative h-[400px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
        <img
          src={slider1}
          alt="RRICO — everyday essentials for the Indian home"
          className="h-full w-full object-cover object-center"
          style={{ transform: 'scale(1.04)', transformOrigin: 'center' }}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#351a13]/80 via-[#351a13]/50 to-[#351a13]/20" />

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="absolute left-5 top-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/70 sm:left-8"
        >
          <Link to="/" className="hover:text-white transition-colors duration-200">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-orange">About</span>
        </nav>

        {/* Headline */}
        <div className="absolute left-5 top-1/2 -translate-y-1/2 sm:left-8 md:left-[max(32px,calc((100%-1280px)/2+32px))]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-brand-orange">
            Our Story
          </p>
          <h1 className="brand-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Who We Are
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
            A focused Indian brand bringing purity and purpose to everyday homes.
          </p>
        </div>
      </section>

      {/* ── 2. Brand Story ─────────────────────────────────────── */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Image side */}
          <div data-reveal="left" className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src={slider2}
                alt="Fresh turmeric — the RRICO promise"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-4 rounded-2xl bg-brand-orange px-6 py-4 shadow-lg sm:-bottom-6 sm:-right-6">
              <p className="brand-serif text-sm font-semibold leading-snug text-white">
                Verified at Source.<br />Trusted for You.
              </p>
            </div>
          </div>

          {/* Text side */}
          <div data-reveal="right">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-brand-orange">
              From India to Your Home
            </p>
            <h2 className="brand-serif mb-6 text-3xl font-semibold leading-tight text-brown sm:text-4xl lg:text-5xl">
              Trusted Quality.<br />Everyday Essentials.
            </h2>

            {/* Trust pills */}
            <div className="mb-6 flex flex-wrap gap-3">
              {['Trusted Quality', 'Direct Enquiries', 'Indian Sourced'].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-2 rounded-full border border-[#4b281e]/15 bg-cream px-4 py-1.5 text-sm font-medium text-brown"
                >
                  <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </div>

            <p className="mb-4 text-base leading-relaxed text-muted-brown">
              <strong className="font-semibold text-brown">RRICO</strong> was founded on a simple belief — the everyday items that fill an Indian home deserve the same attention to quality as any premium product. We started with three essentials: turmeric, raisins, and a room freshener that actually works.
            </p>
            <p className="text-base leading-relaxed text-muted-brown">
              Every product in our range is selected for consistency, purity, and honest value. We are building something small and focused — because a focused range done right is worth more than a hundred products done carelessly.
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-[#4b281e]/10 bg-cream p-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-orange/15">
                <ShieldCheck className="h-5 w-5 text-brand-orange" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-brown">
                Every product carries our promise of quality — no compromises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Founder's Note ──────────────────────────────────── */}
      <section className="border-y border-[#4b281e]/10 bg-cream px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

            {/* Photo */}
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              {/* Decorative frame */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-brand-orange/40"
                style={{ transform: 'translate(14px, 14px)' }}
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl bg-[#e8dcc9] shadow-lg">
                {/* Placeholder portrait — replace src with real founder image when available */}
                <div className="flex aspect-[3/4] w-full items-center justify-center bg-gradient-to-br from-[#e8dcc9] to-[#d4c4b0]">
                  <div className="flex flex-col items-center gap-4 text-center">
                    <img src={logo} alt="" className="h-24 w-24 object-contain opacity-30" />
                    <p className="text-sm font-medium text-muted-brown opacity-60">
                      Founder photo coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div>
              <p className="brand-serif mb-2 text-lg italic text-brand-orange">
                Founder's Note
              </p>
              <h2 className="brand-serif mb-6 text-2xl font-semibold text-brown sm:text-3xl">
                The RRICO Team
              </h2>

              <blockquote className="mb-5 border-l-4 border-brand-orange pl-5">
                <p className="brand-serif text-lg italic leading-relaxed text-muted-brown">
                  "We built RRICO because we believed ordinary households deserve the same standard of quality that premium brands promise but rarely deliver. Our focus is tight — three products done right — and that focus is our strength."
                </p>
              </blockquote>

              <p className="text-base leading-relaxed text-muted-brown">
                Every decision we make — from selecting a supplier to writing a product label — comes back to one question: <strong className="font-semibold text-brown">would we be comfortable putting this in our own home?</strong> That question keeps us honest.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-brown">
                This dedication to <strong className="font-semibold text-brown">quality and authenticity</strong> is at the heart of everything RRICO does, and it will continue to drive us forward as we grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Mission & Vision ────────────────────────────────── */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-brand-orange">
              Rooted in Purpose
            </p>
            <h2 className="brand-serif text-3xl font-semibold text-brown sm:text-4xl lg:text-5xl">
              Driven by Mission,<br className="hidden sm:block" /> Guided by Vision
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Mission */}
            <div
              data-reveal="left"
              className="group rounded-2xl border border-[#4b281e]/10 bg-ivory p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 transition-colors duration-300 group-hover:bg-brand-orange/25">
                <Target className="h-6 w-6 text-brand-orange" aria-hidden="true" />
              </div>
              <h3 className="brand-serif mb-3 text-xl font-semibold text-brown">
                Our Mission
              </h3>
              <p className="text-base leading-relaxed text-muted-brown">
                To be a focused, dependable brand delivering India's finest household essentials with consistency, integrity, and honest value — directly to every Indian home.
              </p>
            </div>

            {/* Vision */}
            <div
              data-reveal="right"
              className="group rounded-2xl border border-[#4b281e]/10 bg-ivory p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 transition-colors duration-300 group-hover:bg-brand-orange/25">
                <Eye className="h-6 w-6 text-brand-orange" aria-hidden="true" />
              </div>
              <h3 className="brand-serif mb-3 text-xl font-semibold text-brown">
                Our Vision
              </h3>
              <p className="text-base leading-relaxed text-muted-brown">
                To establish RRICO as a trusted household name — recognised for a small, deliberate range of products that people reach for without a second thought.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Values ──────────────────────────────────────────── */}
      <section className="border-y border-[#4b281e]/10 bg-cream px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-brand-orange">
              What We Stand For
            </p>
            <h2 className="brand-serif text-3xl font-semibold text-brown sm:text-4xl">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                data-reveal
                style={{ transitionDelay: `${i * 100}ms` }}
                className="group rounded-2xl bg-ivory p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/15 transition-colors duration-300 group-hover:bg-brand-orange/25">
                  <Icon className="h-5 w-5 text-brand-orange" aria-hidden="true" />
                </div>
                <h3 className="brand-serif mb-2 text-lg font-semibold text-brown">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-brown">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Product Gallery ─────────────────────────────────── */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-brand-orange">
              Discover Our Range
            </p>
            <h2 className="brand-serif text-3xl font-semibold text-brown sm:text-4xl">
              Three products.<br className="hidden sm:block" /> All essential.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {galleryImages.map(({ src, alt }, i) => (
              <div
                key={alt}
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
                className="group overflow-hidden rounded-2xl"
              >
                <img
                  src={src}
                  alt={alt}
                  className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  style={{ '--tw-scale-x': 1.08, '--tw-scale-y': 1.08 }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. CTA Banner ──────────────────────────────────────── */}
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div
          data-reveal
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-brown-deep px-8 py-10 sm:flex-row sm:items-center sm:px-12 sm:py-12"
        >
          <div>
            <p className="brand-serif mb-1 text-lg italic text-brand-orange">
              Let's Connect
            </p>
            <h2 className="brand-serif text-2xl font-semibold text-white sm:text-3xl">
              Interested in the RRICO range?
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/70">
              Reach out to us directly for enquiries, bulk orders, or to learn more about our products.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn brand-btn flex-shrink-0 rounded-full border-brand-orange bg-brand-orange px-8 py-3 text-sm font-semibold text-brown-deep hover:bg-[#e07d10] hover:border-[#e07d10]"
          >
            Get in Touch
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default About
