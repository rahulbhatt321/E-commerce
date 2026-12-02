
import React, { useEffect, useState } from "react";
import { CartRow } from "./CartRow";
import { Button } from "./Button";
import { Link } from "react-router-dom";

export const CartList = ({ products = [], cart, updateCart }) => {
  const [localCart, setLocalCart] = useState(cart || {});

  useEffect(() => {
    setLocalCart(cart || {});
  }, [cart]);

  // Change quantity
  function handleQuantityChange(productId, newQuantity) {
    const quantity = Math.max(1, Number(newQuantity) || 1);

    setLocalCart((previousCart) => ({
      ...previousCart,
      [productId]: quantity,
    }));
  }

  // Remove product
  function handleRemove(productId) {
    const newCart = { ...localCart };
    delete newCart[productId];

    setLocalCart(newCart);
    updateCart(newCart);
  }

  // Update cart
  function handleUpdateCart() {
    const cleanedCart = {};

    Object.entries(localCart).forEach(([id, quantity]) => {
      const number = Number(quantity);

      if (Number.isInteger(number) && number > 0) {
        cleanedCart[id] = number;
      }
    });

    setLocalCart(cleanedCart);
    updateCart(cleanedCart);
  }

  // Calculate total
  const total = products.reduce((sum, product) => {
    const quantity = Number(localCart[product.id]) || 0;

    // Supports both priceCents and regular price
    const price = product.priceCents != null
      ? Number(product.priceCents) / 100
      : Number(product.price) || 0;

    return sum + price * quantity;
  }, 0);

  const totalItems = products.reduce(
    (sum, product) => sum + (Number(localCart[product.id]) || 0),
    0
  );

  const hasChanges =
    JSON.stringify(localCart) !== JSON.stringify(cart || {});

  // Empty cart
  if (products.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
        <div className="text-7xl mb-5">🛒</div>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Your Cart is Empty!
        </h2>

        <p className="text-gray-500 mt-3 max-w-sm">
          You haven't added any products to your cart yet.
          Start shopping and find something you love.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-orange-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-orange-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-6 sm:py-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">
            Shopping Cart
          </h2>

          <p className="text-gray-500 text-sm sm:text-base mt-2">
            Review your products and update quantities.
          </p>
        </div>

        <span className="w-fit bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold text-sm">
          {totalItems} Items
        </span>

      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

        {/* Products */}
        <div className="lg:col-span-2 space-y-4 min-w-0">

          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition p-3 sm:p-5 overflow-hidden"
            >
              <CartRow
                product={product}
                quantity={localCart[product.id] ?? 1}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemove}
              />
            </div>
          ))}

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 py-3"
          >
            ← Continue Shopping
          </Link>

        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">

            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Order Summary
            </h3>

            <div className="flex justify-between text-gray-600 mb-4 gap-3">
              <span>Products ({totalItems})</span>
              <span className="font-medium text-gray-900">
                ${total.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-gray-600 mb-5">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">
                FREE
              </span>
            </div>

            <div className="border-t border-gray-300 pt-5 flex justify-between items-center gap-3">
              <span className="text-lg font-bold text-gray-900">
                Total
              </span>

              <span className="text-2xl font-extrabold text-orange-600">
                ${total.toFixed(2)}
              </span>
            </div>

            <Button
              type="button"
              onClick={handleUpdateCart}
              disabled={!hasChanges}
              className="w-full mt-6 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {hasChanges ? "Update Cart" : "Cart Updated"}
            </Button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Secure shopping experience
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};
