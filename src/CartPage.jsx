import React, { useState } from 'react'
import { useEffect } from 'react';
import { getProductData } from './api';
import { ImCross } from 'react-icons/im';
import { CartList } from './CartList';

function CartPage({ cart, updateCart }) {
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([]);
  

  

  useEffect(function () {
    setLoading(true);
    const productIds = Object.keys(cart);
    const myProductPromises = productIds.map(function (id) {
      return getProductData(id);
    });
    Promise.all(myProductPromises).then(function (products) {
      setProducts(products);
      setLoading(false);
    });
  }, [cart]);

  
  function updateMyCart() {
    updateCart(localCart);

  }

 
  if (loading) {
    return (<h1 className='text-3xl'>loading...</h1>);
  }

  return (
    <>
      <div className='max-w-6xl py-20 px-16 mx-auto shadow-3xl shadow shadow-black'>
        <CartList products={products} cart={cart} updateCart={updateCart}/>

      </div>

    
    </>
  );
}
export default CartPage;
