import { useEffect } from "react";
import HeroSection from "../Components/HeroSection.jsx";
import ProductCard from "../Components/ProductCard.jsx";
import SectionHeading from "../Components/SectionHeading.jsx";
import { ArrowRight, House, PackageCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/rrico-logo.png";
import { products } from "../data/products.js";

const rangeHighlights = [
  { icon: Sparkles, label: "Spices", description: "A pantry favourite" },
  { icon: PackageCheck, label: "Dry fruits", description: "Simple everyday goodness" },
  { icon: House, label: "Home fragrance", description: "A fresh finishing touch" },
];

const reasons = [
  {
    number: "01",
    title: "A considered range",
    description: "Explore spices, dry fruits and home fragrance in one place.",
  },
  {
    number: "02",
    title: "Everyday essentials",
    description: "Discover familiar products chosen for daily life at home.",
  },
  {
    number: "03",
    title: "Here to help",
    description: "Have a question about a product? Get in touch with our team.",
  },
];

function Home() {
  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-home-reveal]");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-ivory">
      <HeroSection />
      <section className="border-b border-[#4b281e]/10 bg-cream px-5 py-7 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0">
          {rangeHighlights.map(({ icon: Icon, label, description }, index) => (
            <div
              key={label}
              data-home-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
              className="flex items-center gap-4 sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ivory text-brand-orange">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-semibold text-brown">{label}</h2>
                <p className="mt-1 text-sm text-muted-brown">{description}</p>
              </div>
              {index < rangeHighlights.length - 1 && (
                <span className="ml-auto hidden h-10 border-r border-[#4b281e]/10 sm:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end" data-home-reveal>
            <SectionHeading
              subtitle="A LITTLE SOMETHING FOR EVERY DAY"
              title="Meet the RRICO range."
              align="left"
              className="max-w-2xl"
            />
            <Link
              to="/products"
              className="brand-link group inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-semibold text-brown"
            >
              Explore all products
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14 lg:gap-7">
            {products.map((product, index) => (
              <div
                key={product.id}
                data-home-reveal
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-[#4b281e]/10 bg-cream px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div data-home-reveal className="mb-9 text-center sm:mb-12">
            <SectionHeading
              subtitle="A CLOSER LOOK"
              title="Good things for home and pantry."
              description="Explore a few of the everyday favourites in the RRICO range."
              align="center"
            />
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            {products.slice(0, 2).map((product, index) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                data-home-reveal
                style={{ transitionDelay: `${index * 120}ms` }}
                className={`group relative isolate flex min-h-[340px] overflow-hidden rounded-3xl bg-brown-deep shadow-[0_16px_40px_rgba(53,26,19,.14)] sm:min-h-[420px] ${
                  index === 0 ? "home-feature-left" : "home-feature-right"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="home-feature-image absolute inset-0 -z-10 h-full w-full object-cover"
                />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#24120d]/85 via-[#24120d]/20 to-transparent" />
                <div className="mt-auto flex w-full items-end justify-between gap-4 p-6 text-white sm:p-9">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-brand-gold">
                      {product.category}
                    </p>
                    <h3 className="brand-serif text-3xl font-semibold sm:text-4xl">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-white/80">Discover the range</p>
                  </div>
                  <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors duration-300 group-hover:bg-white group-hover:text-brown">
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div data-home-reveal>
            <SectionHeading
              subtitle="THE RRICO DIFFERENCE"
              title="A simpler way to find your everyday favourites."
              align="center"
            />
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-14">
            {reasons.map((reason, index) => (
              <article
                key={reason.number}
                data-home-reveal
                style={{ transitionDelay: `${index * 100}ms` }}
                className="rounded-2xl border border-[#4b281e]/10 bg-white/70 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(75,40,30,.08)] sm:p-7"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream text-sm font-semibold text-brand-orange">
                  {reason.number}
                </span>
                <h3 className="brand-serif mt-5 text-xl font-semibold text-brown">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-brown">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16">
          <div data-home-reveal className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-3xl bg-cream p-8 sm:min-h-80">
            <span className="absolute -left-12 -top-12 h-48 w-48 rounded-full border border-[#4b281e]/10" />
            <span className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full border border-[#4b281e]/10" />
            <img src={logo} alt="RRICO" className="relative h-44 w-44 object-contain sm:h-56 sm:w-56" />
          </div>
          <div data-home-reveal className="py-2 text-center lg:text-left">
            <SectionHeading
              subtitle="A LITTLE ABOUT RRICO"
              title="Everyday essentials, thoughtfully brought together."
              description="From familiar pantry favourites to a fresh touch for your home, discover a focused range made for everyday living."
              align="center"
              className="mx-auto max-w-2xl lg:mx-0 lg:text-left"
            />
            <Link
              to="/about"
              className="btn brand-btn mt-7 rounded-full px-7 text-sm font-semibold"
            >
              Get to know us
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:pb-24">
        <div data-home-reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-brown-deep px-6 py-9 text-white sm:flex-row sm:items-center sm:px-10 sm:py-11 lg:px-14">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-brand-gold">
              WE’RE HERE TO HELP
            </p>
            <h2 className="brand-serif text-2xl font-semibold sm:text-3xl">
              Looking for something in our range?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
              Send us a note and we’ll be happy to help with your enquiry.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn shrink-0 rounded-full border-0 bg-brand-gold px-7 font-semibold text-brown-deep transition-transform duration-200 hover:scale-[1.03] hover:bg-[#eeb831]"
          >
            Contact us
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
