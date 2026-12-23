import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#4b281e]/10 bg-cream">
      <figure className="aspect-[4/3] overflow-hidden bg-cream">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </figure>
      <div className="p-5 sm:p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-brand-orange">
          {product.category}
        </p>
        <h3 className="brand-serif text-2xl font-semibold text-brown">
          {product.name}
        </h3>
        {product.description && (
          <p className="mt-3 min-h-20 text-sm leading-relaxed text-muted-brown">
            {product.description}
          </p>
        )}
        <Link
          to={`/products#${product.id}`}
          className="brand-link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brown"
        >
          View product
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
