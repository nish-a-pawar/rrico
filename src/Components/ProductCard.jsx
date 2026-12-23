import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#4b281e]/10 bg-cream">
      <figure className="aspect-[4/3] overflow-hidden bg-cream">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </figure>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-brand-orange">
          {product.category}
        </p>
        <h3 className="brand-serif text-2xl font-semibold text-brown">
          {product.name}
        </h3>
        <p className="mt-3 min-h-20 text-sm leading-relaxed text-muted-brown">
          {product.description}
        </p>
        <div className="mt-auto pt-5">
          <Link
            to={`/products/${product.id}`}
            className="brand-link inline-flex items-center gap-2 text-sm font-semibold text-brown"
          >
            View product
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
