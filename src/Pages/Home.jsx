import { useEffect } from "react";
import HeroSection from "../Components/HeroSection.jsx";
import ProductCard from "../Components/ProductCard.jsx";
import InfoCards from "../Components/InfoCards.jsx";
import SectionHeading from "../Components/SectionHeading.jsx";
import { Link } from "react-router-dom";
import logo from "../assets/rrico-logo.png";
import { products } from "../data/products.js";

const reasons = [
  {
    number: "01",
    title: "A focused range",
    description: "Three products organised around household and home use.",
  },
  {
    number: "02",
    title: "Clear categories",
    description: "Spices, dry fruits and home fragrance are shown separately.",
  },
  {
    number: "03",
    title: "Direct enquiries",
    description: "Use the Contact page to ask about the RRICO range.",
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
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div data-home-reveal>
            <SectionHeading
              subtitle="OUR RANGE"
              title="Picked for everyday use."
              align="center"
            />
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

      <section className="border-y border-[#4b281e]/10 bg-cream px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div data-home-reveal>
            <SectionHeading
              subtitle="WHY CHOOSE US"
              title="A simpler way to stock your home."
              align="center"
            />
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-14">
            {reasons.map((reason, index) => (
              <div
                key={reason.number}
                data-home-reveal
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <InfoCards {...reason} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div data-home-reveal className="mx-auto grid max-w-7xl items-center gap-10 rounded-2xl border border-[#4b281e]/10 bg-cream p-6 sm:p-10 lg:grid-cols-[.35fr_.65fr] lg:px-16 lg:py-14">
          <div className="flex justify-center">
            <img src={logo} alt="" className="h-44 w-44 object-contain sm:h-52 sm:w-52" />
          </div>
          <div className="text-center lg:text-left">
            <SectionHeading
              subtitle="OUR STORY"
              title="Rooted in the Indian home."
              description="Our story and brand history are being prepared for publication. Approved details will be added here before launch."
              align="center"
              className="mx-auto max-w-xl lg:mx-0 lg:text-left"
            />
            <Link
              to="/about"
              className="btn brand-btn mt-6 rounded-full px-6 text-sm font-semibold"
            >
              Read our Story
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
