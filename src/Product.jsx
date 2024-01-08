import React from 'react'
import { Link } from "react-router-dom";

const Product = ({title, price, category, thumbnail , rating, id }) => {
  return (
    <div className='bg-white max-w-sm rounded overflow-hidden shadow-lg'>
      <div className='w-full aspect-square'>
        <img className='w-full h-full object-cover' src={thumbnail}/>
        </div>
        <div className='font-semibold text-gray-400 ml-2 mt-2'>{category}</div>
        <div className='font-medium ml-2 mt-2'>{title}</div>
        <div className='ml-2 mt-2'> $ {price}</div>
        <div className='ml-2 mt-2 mb-2  '>{rating}</div>
        <Link className='text-yellow-600 font-bold ml-2 hover:cursor-pointer hover:underline hover:text-blue-700  ' to={"/products/" + id}>View Detail</Link>

    </div>
  )
}
export default Product;