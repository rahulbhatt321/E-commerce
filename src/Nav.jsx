import React from 'react'
import { HiOutlineShoppingBag } from "react-icons/hi";
import { Link } from 'react-router-dom';

const Nav = ({ productCount }) => {
  return (
    <>
      <div className=' bg-white flex   justify-between max-w-screen-lg mx-auto mb-4 shadow shadow-black'>
         <img className='w-36 mx-16 my-8' src='mycart.svg'/> 
        <div className='mt-4'>
          <Link to='/cart'>{<HiOutlineShoppingBag size="3em" color="red" />}
            <div className='flex flex-col items-center -m-7 font-semibold'>
              <span className='cursor-pointer'>{productCount}</span>
            </div>
            </Link>
        </div>
      </div>
    </>
  )
}
export default Nav; 