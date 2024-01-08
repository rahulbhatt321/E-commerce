import React from 'react'
import { ImCross } from 'react-icons/im'

export const CartRow = ({ product, quantity, OnQuantityChange,  onRemove }) => {

    function handleChange(event){
        OnQuantityChange(product.id, +event.target.value);

    }

    function handleCrossClick(){
        onRemove(product.id);

    }
    return (
        <>
            <div className='flex flex-row items-center space-x-4 px-4 py-2 border-4 border-gray-300 '>
                <div className='w-10 h-10 cursor-pointer' >
                    <ImCross onClick={handleCrossClick} />
                </div>
                <div className='w-10 h-10'>
                    <img className='object-cover w-full h-full' src={product.thumbnail} />
                </div>
                <h3 className='grow'>{product.title}</h3>
                <div className='w-20'>${product.price}</div>
                <div className='w-32'>
                    <input type='number' className='w-10 mx-2 border border-gray-600 rounded-md'
                        value={quantity} onChange={handleChange}
                    ></input>
                </div>
                <div className='w-20 '>${product.price * quantity}</div>
            </div>
        </>
    )
}
