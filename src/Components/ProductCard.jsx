import React from "react";

function ProductCard() {
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Turmeric Powder</h2>
        <p className="text-sm text-gray-400 text-left">
            Turmeric powder is a vibrant yellow spice derived from the root of the turmeric plant. It is widely used in cooking for its earthy flavor and color, as well as for its potential health benefits, including anti-inflammatory and antioxidant properties.
        </p>
        <div className="card-actions justify-end">
          <button className="btn btn-outline">Explore →</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
