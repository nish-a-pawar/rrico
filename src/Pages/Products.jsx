import SectionHeading from "../Components/SectionHeading.jsx";
import ProductCard from "../Components/ProductCard.jsx";
import { products } from "../data/products.js";

function Products() {
  return (
    <main className="min-h-[70vh] bg-ivory px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          subtitle="OUR RANGE"
          title="RRICO products"
          description="A focused range of products for everyday household use."
          align="left"
        />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14 lg:gap-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Products
