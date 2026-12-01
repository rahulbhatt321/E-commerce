
import React, { useEffect, useState } from "react";
import { CartRow } from "./CartRow";
import { Button } from "./Button";

export const CartList = ({ products, cart, updateCart }) => {
  const [localCart, setLocalCart] = useState(cart || {});

  useEffect(() => {
    setLocalCart(cart || {});
  }, [cart]);

  // Change quantity locally
  function handleQuantityChange(productId, newQuantity) {
    setLocalCart((previousCart) => ({
      ...previousCart,
      [productId]: newQuantity,
    }));
  }

  // Remove product immediately from saved cart
  function handleRemove(productId) {
    const newCart = { ...localCart };

    delete newCart[productId];

    setLocalCart(newCart);

    // IMPORTANT: Update global cart and localStorage immediately
    updateCart(newCart);
  }

  // Save quantity changes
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
    const price = Number(product.priceCents) / 100;

    return sum + price * quantity;
  }, 0);

  const hasChanges =
    JSON.stringify(localCart) !== JSON.stringify(cart || {});

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-gray-800">
          Your Cart is Empty!
        </h2>

        <p className="text-gray-500 mt-3">
          You haven't added any products to your cart.
        </p>

        <a
          href="/"
          className="inline-block mt-6 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Shopping Cart
          </h2>

          <p className="text-gray-500 mt-1">
            Review your products and update quantities.
          </p>
        </div>

        <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold text-sm">
          {products.length} Products
        </span>
      </div>

      {/* Product rows */}
      {products.map((product) => (
        <CartRow
          key={product.id}
          product={product}
          quantity={localCart[product.id] ?? 1}
          onQuantityChange={handleQuantityChange}
          onRemove={handleRemove}
        />
      ))}

      {/* Cart summary */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 sm:p-6 mt-8">

        <h3 className="text-xl font-bold text-gray-900 mb-5">
          Cart Summary
        </h3>

        <div className="flex justify-between text-gray-600 mb-3">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-gray-600 mb-4">
          <span>Shipping</span>
          <span className="text-green-600 font-semibold">Free</span>
        </div>

        <div className="border-t border-gray-300 pt-4 flex justify-between items-center">
          <span className="text-lg font-bold">Total</span>

          <span className="text-2xl font-extrabold text-orange-600">
            ${total.toFixed(2)}
          </span>
        </div>

        <Button
          type="button"
          onClick={handleUpdateCart}
          disabled={!hasChanges}
          className="w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {hasChanges ? "Update Cart" : "Cart Updated"}
        </Button>

      </div>
    </div>
  );
};
