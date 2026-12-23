import HeroSection from "../Components/HeroSection.jsx";
import ProductCard from "../Components/ProductCard.jsx";
import InfoCards from "../Components/InfoCards.jsx";
import SectionHeading from "../Components/SectionHeading.jsx";
import { Link } from "react-router-dom";
import slider1 from "../assets/slider1.png";
import { products } from "../data/products.js";

const reasons = [
  {
    number: "01",
    title: "A focused range",
    description:
      "Three products, presented clearly for the Indian kitchen and home.",
  },
  {
    number: "02",
    title: "Care in every pack",
    description:
      "A consistent presentation from product selection through to delivery.",
  },
  {
    number: "03",
    title: "Sizes for every home",
    description: "Choose from the range shown on the products page.",
  },
  {
    number: "04",
    title: "Easy to reach",
    description:
      "Use the contact page to send a question or a trade enquiry.",
  },
];

function Home() {
  return (
    <main className="bg-ivory">
      <HeroSection />
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            subtitle="OUR RANGE"
            title="Picked for everyday use."
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14 lg:gap-7">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#4b281e]/10 bg-cream px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            subtitle="WHY CHOOSE US"
            title="A simpler way to stock your home."
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {reasons.map((reason) => (
              <InfoCards key={reason.number} {...reason} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="overflow-hidden rounded-2xl bg-cream">
            <img
              src={slider1}
              alt="RRICO range of turmeric, raisins and room freshener"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              subtitle="OUR STORY"
              title="Rooted in the Indian home."
              description="We began with a simple idea: the things a home uses every day deserve to be chosen with care. We started in the kitchen and are growing, one well-made product at a time, into the rest of the home."
              align="left"
              className="max-w-xl"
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
