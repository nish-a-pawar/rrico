import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products.js";

function ProductDetails() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <main className="min-h-[70vh] bg-ivory px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="brand-serif text-4xl font-semibold text-brown">Product not found</h1>
          <Link to="/products" className="brand-link mt-6 inline-flex items-center gap-2 text-brown">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-ivory px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-2xl bg-cream">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-brand-orange">
            {product.category}
          </p>
          <h1 className="brand-serif text-4xl font-semibold text-brown sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-brown">
            {product.description}
          </p>
          <Link
            to="/contact"
            className="btn brand-btn mt-8 rounded-full px-6 text-sm font-semibold"
          >
            Enquire about this product
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails