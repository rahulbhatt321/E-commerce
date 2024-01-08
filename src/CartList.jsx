import React, { useEffect, useState } from 'react'
import { Button } from './Button';
import { CartRow } from './CartRow'

export const CartList = ({ products, cart, updateCart }) => {

  const [localCart, setLocalCart] = useState(cart)
  useEffect(function () {
    setLocalCart(cart);
  },
    [cart]
  );

  function handleQuantityChange( productId, newValue) {
    
    console.log('handlechange', newValue, productId);
    const newLocalCart = { ...localCart, [productId]: newValue }
    setLocalCart(newLocalCart);

  }

  function handleUpdateCartClick(){
    updateCart(localCart);
  }
  function handleRemove(productId) {

    const newCart = { ...cart }
    console.log('before delte', cart);
    console.log('productid', productId);

    delete newCart[productId];
    updateCart(newCart);

  }


  return (
    <>
      <div>
        <div className='flex px-4 py-2 space-x-4 border border-gray-300 bg-gray-100'>
          <div className='ml-28 grow'>Product</div>
          <div className='w-20'>price</div>
          <div className='w-32'>Qunatity</div>
          <div className='w-20'>SubTotal</div>
        </div>
        {products.map(function (p) {
          return <CartRow key={p.id} product={p} quantity={localCart[p.id]} OnQuantityChange={handleQuantityChange}  onRemove={handleRemove}/>;
        })}
        <div className='flex justify-end px-4 py-2 border border-gray-300 '>
          <Button onclick={handleUpdateCartClick}>Update Cart</Button>
        </div>
      </div>
    </>
  );
}
