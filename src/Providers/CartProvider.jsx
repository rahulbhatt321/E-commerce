
import React, { useState } from "react";
import { CartContext } from "../Contexts";
import { getCart, saveCart } from "../api";

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => getCart());

  // Update and save cart
  function updateCart(newCart) {
    setCart(newCart);
    saveCart(newCart);
  }

  // Add product to cart
  function AddToCart(productId, count = 1) {
    const quantity = Number(count);

    if (!Number.isInteger(quantity) || quantity < 1) return;

    const newCart = {
      ...cart,
      [productId]: (Number(cart[productId]) || 0) + quantity,
    };

    updateCart(newCart);
  }

  // Calculate total cart quantity
  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + (Number(quantity) || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        updateCart,
        AddToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
