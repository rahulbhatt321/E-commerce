import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { BsTwitter } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";


const Footer = () => {
  return (
    <>
      <div className=' bg-slate-400 mt-4 '>
        <div className="max-w-screen-lg mx-auto flex flex-wrap gap-10 py-10 px-96 hover:cursor-pointer">
          <FaFacebook size="3em" />
          <BsTwitter size="3em" />
          <BsInstagram size="3em" />
        </div>
        <hr className="border-2 border-white  drop-shadow-xl " />
        <p className='  gap-10 mt-4  py-2 text-white text-center '>Powered By Rahul Bhatt</p>
      </div>
    </>
  )
}
export default Footer;
