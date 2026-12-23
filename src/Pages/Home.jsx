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
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-14">
            {reasons.map((reason) => (
              <InfoCards key={reason.number} {...reason} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-2xl border border-[#4b281e]/10 bg-cream p-6 sm:p-10 lg:grid-cols-[.35fr_.65fr] lg:px-16 lg:py-14">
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
