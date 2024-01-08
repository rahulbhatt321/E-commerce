
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { IoMdArrowRoundBack } from 'react-icons/io';
import { ImSpinner10, ImSpinner9 } from 'react-icons/im';
import { getProductData } from './api';
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { FiArrowRight } from 'react-icons/fi';
import { FiArrowLeft } from 'react-icons/fi';
import { Button } from './Button';



export const Productdetails = ({ onAddToCart }) => {

  const params = useParams();
  const id = +params.id;

  const [product, setproduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(1);




  useEffect(function () {
    // for(let i=0; i<virtual.length; i++) {
    //     const p=virtual[i];
    //     if(id==p.id){
    //       setproduct(p);
    //       break;
    //     }
    //   }
    getProductData(id).then(p => {
      setproduct(p);
      setLoading(false);
    });
  }, [id]);

  function handleCountChange(event) {
    setCount(+event.target.value);
  }
  function handleButtonClick() {
    onAddToCart(id, count)
  }

  if (loading) {
    return <div className='flex justify-center items-center  h-screen'>
      {<CgSpinnerTwoAlt className='animate-spin text-5xl' />}
    </div>
  }


  return (
    <>
      <div className='max-w-screen-lg mx-auto  flex flex-wrap py-4 gap-10 '>


        <Link to="/"><IoMdArrowRoundBack className='text-2xl hover:cursor-pointer' /></Link>
      </div>
      <div className='container px-2 py-4  flex border-4  border-gray-200 m-4 max-w-screen-lg mx-auto bg-white'>
        <div className='w-8/12'>
          <img className='w-full h-full object-cover' src={product.thumbnail} alt="product" />
        </div>
        <div className='flex flex-col ml-8'>
          <div className='text-3xl'>
            <h1>{product.title}</h1>
          </div>

          <div className='text-2xl mt-3 font-semibold'>
            <h1>  $ {product.price}</h1>
          </div>

          <div className='text-xl w-85 mt-8 '>
            {product.description}
          </div>

          <div className='flex flex-row space-x-14 space-y-28'>
            <div>
              <input value={count} onChange={handleCountChange} name="quantity" id="" className='px-2 py-2 w-16 mt-28 border-2 border-gray-400 font-semibold text-2xl' type="number" />
            </div>
            <div>
              <Button onClick={handleButtonClick} >Add to cart</Button>
            </div>

          </div>
        </div>
      </div>

      <div className='flex justify-between mt-4'>
        <div>
          {id < 100 && (
            <Link className="flex items-center justify-center hover:bg-gray-900 w-36 border border-gray-50 p-1.71 bg-gray-800 rounded-md font-sans font-bold text-2xl leading-4 text-white"
              to={'/products/' + (id + 1)}
            >Next
              <FiArrowRight className="" />
            </Link>
          )}
        </div>

        <div>
          {id > 1 && (
            <Link className="flex items-center justify-center hover:bg-gray-900 w-36 border border-gray-50 p-1.71 bg-gray-800 rounded-md font-sans font-bold text-2xl leading-4 text-white mb-4"
              to={'/products/' + (id - 1)}>
              <FiArrowLeft className="" />
              Previous
            </Link>
          )}
        </div>
      </div>
    </>
  )
}
export default Productdetails;