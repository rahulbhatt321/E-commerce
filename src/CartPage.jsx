
import React, { useEffect, useState } from "react";
import { CartList } from "./CartList";
import { withCart } from "./withProvider";
import { getProductByIds } from "./api";

function CartPage({ cart, updateCart }) {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchCartProducts() {
      setLoading(true);

      try {
        const productIds = Object.keys(cart || {});

        if (productIds.length === 0) {
          setProducts([]);
          return;
        }

        const data = await getProductByIds(productIds);

        if (isMounted) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Error fetching cart products:", error);
        if (isMounted) setProducts([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchCartProducts();

    return () => {
      isMounted = false;
    };
  }, [cart]);

  if (loading) {
    return <h1 className="text-3xl">Loading...</h1>;
  }

  if (products.length === 0) {
    return <h1 className="text-2xl text-center py-20">Your cart is empty.</h1>;
  }

  return (
    <div className="max-w-6xl py-20 px-16 mx-auto shadow-3xl shadow-black">
      <CartList
        products={products}
        cart={cart}
        updateCart={updateCart}
      />
    </div>
  );
}

export default withCart(CartPage);
