
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { FiMinus, FiPlus } from "react-icons/fi";
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { getProductData } from "./api";
import { withCart } from "./withProvider";

export const Productdetails = ({ AddToCart }) => {
  const { id } = useParams();
  const productId = Number(id);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProduct() {
      setLoading(true);
      setError("");
      setProduct(null);
      setCount(1);

      try {
        const data = await getProductData(productId);

        if (isMounted) {
          if (data) {
            setProduct(data);
          } else {
            setError("Product not found.");
          }
        }
      } catch (err) {
        console.error("Product loading error:", err);

        if (isMounted) {
          setError("Unable to load product. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (!Number.isInteger(productId) || productId < 1) {
      setError("Invalid product ID.");
      setLoading(false);
    } else {
      fetchProduct();
    }

    return () => {
      isMounted = false;
    };
  }, [productId]);

  function decreaseCount() {
    setCount((previous) => Math.max(1, previous - 1));
  }

  function increaseCount() {
    setCount((previous) => previous + 1);
  }

  function handleCountChange(event) {
    const value = Number(event.target.value);

    if (Number.isInteger(value) && value >= 1) {
      setCount(value);
    }
  }

  function handleAddToCart() {
    if (product && AddToCart) {
      AddToCart(product.id, count);
    }
  }

  const ratingStars =
    typeof product?.rating === "object"
      ? product.rating?.stars
      : product?.rating;

  const ratingCount =
    typeof product?.rating === "object"
      ? product.rating?.count
      : null;

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center">
        <CgSpinnerTwoAlt className="animate-spin text-5xl text-orange-600" />
        <p className="mt-3 text-gray-500">Loading product...</p>
      </div>
    );
  }

  // Error Screen
  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {error || "Product not found"}
        </h2>

        <Link
          to="/"
          className="mt-5 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-5 sm:py-8">

      <div className="max-w-5xl mx-auto px-3 sm:px-5">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 font-semibold mb-5 transition"
        >
          <IoMdArrowRoundBack size={22} />
          Back to Products
        </Link>

        {/* Product Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 p-4 sm:p-6">

            {/* Product Image */}
            <div className="flex items-center justify-center bg-gray-50 rounded-xl p-3 min-h-[240px] sm:min-h-[300px]">

              <img
                src={product.image}
                alt={product.name}
                className="w-full max-w-[240px] h-[230px] sm:max-w-[280px] sm:h-[280px] lg:max-w-[300px] lg:h-[300px] object-contain"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/400x400?text=No+Image";
                }}
              />

            </div>

            {/* Product Information */}
            <div className="flex flex-col justify-center py-2">

              <p className="text-orange-600 font-semibold text-xs sm:text-sm mb-2 uppercase tracking-wide">
                GlowCart Collection
              </p>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <span className="text-yellow-500">
                  ⭐ {ratingStars ?? "No rating"}
                </span>

                {ratingCount != null && (
                  <span className="text-gray-500 text-sm">
                    ({ratingCount} reviews)
                  </span>
                )}
              </div>

              {/* Price */}
              <p className="text-2xl sm:text-3xl font-bold text-orange-600 mt-4">
                ${(Number(product.priceCents) / 100).toFixed(2)}
              </p>

              {/* Description */}
              <div className="mt-5">
                <h3 className="font-bold text-gray-800 mb-2">
                  Product Description
                </h3>

                <p className="text-sm sm:text-base text-gray-600 leading-6">
                  {product.description || "No description available."}
                </p>
              </div>

              {/* Quantity */}
              <div className="mt-5">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Quantity
                </h3>

                <div className="flex items-center border border-gray-300 rounded-lg w-fit overflow-hidden">

                  <button
                    type="button"
                    onClick={decreaseCount}
                    disabled={count <= 1}
                    className="p-2.5 hover:bg-gray-100 disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>

                  <input
                    type="number"
                    min="1"
                    value={count}
                    onChange={handleCountChange}
                    className="w-12 text-center font-semibold outline-none"
                  />

                  <button
                    type="button"
                    onClick={increaseCount}
                    className="p-2.5 hover:bg-gray-100"
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>

                </div>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-5 w-full sm:w-fit bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-7 rounded-lg shadow-sm transition duration-300"
              >
                🛒 Add to Cart
              </button>

              {/* Extra Information */}
              <div className="mt-5 pt-4 border-t border-gray-100 space-y-2 text-sm text-gray-500">
                <p>✓ Quality products</p>
                <p>✓ Easy shopping experience</p>
                <p>✓ Secure checkout experience</p>
              </div>

            </div>
          </div>
        </div>

        {/* Previous and Next Buttons */}
        <div className="max-w-4xl mx-auto flex justify-between items-center gap-3 mt-6">

          {productId > 1 ? (
            <Link
              to={`/products/${productId - 1}`}
              className="flex items-center gap-2 bg-gray-800 hover:bg-orange-600 text-white px-4 sm:px-6 py-2.5 rounded-lg font-semibold text-sm sm:text-base transition"
            >
              <FiArrowLeft />
              Previous
            </Link>
          ) : (
            <div />
          )}

          {productId < 10 && (
            <Link
              to={`/products/${productId + 1}`}
              className="flex items-center gap-2 bg-gray-800 hover:bg-orange-600 text-white px-4 sm:px-6 py-2.5 rounded-lg font-semibold text-sm sm:text-base transition"
            >
              Next
              <FiArrowRight />
            </Link>
          )}

        </div>

      </div>
    </div>
  );
};

export default withCart(Productdetails);
