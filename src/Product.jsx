
import React from "react";
import { Link } from "react-router-dom";

const Product = ({ product }) => {
  if (!product) return null;

  const ratingStars =
    typeof product.rating === "object"
      ? product.rating?.stars
      : product.rating;

  const ratingCount =
    typeof product.rating === "object"
      ? product.rating?.count
      : null;

  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition">

      <Link to={`/products/${product.id}`}>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain mb-4"
          onError={(e) => {
            e.currentTarget.alt = "Image not available";
          }}
        />

        <h2 className="text-lg font-semibold mb-2">
          {product.name}
        </h2>

      </Link>

      <p className="text-xl font-bold text-orange-600">
        ${(Number(product.priceCents) / 100).toFixed(2)}
      </p>

      <div className="flex items-center gap-2 mt-2">
        <span className="text-yellow-500">
          ⭐ {ratingStars ?? "No rating"}
        </span>

        {ratingCount != null && (
          <span className="text-gray-500 text-sm">
            ({ratingCount} reviews)
          </span>
        )}
      </div>

      <p className="text-gray-600 text-sm mt-2">
        {product.description}
      </p>

    </div>
  );
};

export default Product;
