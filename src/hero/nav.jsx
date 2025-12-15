import React from 'react'
import Logo from '../assets/logo2.png'
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react';


const Nav = () => {

const [isOpen, setIsOpen] = useState(false);



  return (
     <div>

     
    <div className='hidden  px-10 sticky top-0  md:flex justify-between items-center p-1 shadow-[0_0_0_1px_rgba(0,0,0,0.08)] z-10    text-black'>
      <div>
        <img className='h-14 ' src={Logo} alt="Mecxa Logo" />
      </div>

      <div>
        <img src="" alt="" />
      </div>





      <div>


        <ul className='flex space-x-10 font-cursive text-md font-semibold cursor-pointer'>
          <li>Home</li>
          <li>About</li>
          <li>What We Do</li>
          <li>Course</li>
          <li>Testimonials</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>


    <div className='md:hidden relative'>
      {/* mobile nav  */}
      <div className='md:hidden flex justify-between items-center px-5 py-3 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]  text-black '>
        <div>
          <img className='h-12' src={Logo} alt="Mecxa Logo" />
        </div>
        <div>
          <GiHamburgerMenu size={25}  onClick={() => setIsOpen(!isOpen)}/>
        </div>
    </div>

    <div className={`absolute bg-white w-full px-5 py-5 pb-10 shadow-lg z-100 ${isOpen ? 'block' : 'hidden'}`}>
      {/* mobile nav list */}
      <ul onClick={() => setIsOpen(false)} className='flex flex-col gap-y-5 items-center text-gray-800 font-semibold cursor-pointer'>
        <li>Home</li>
        <li>About</li>
        <li>What We Do</li>
        <li>Course</li>
        <li>Testimonials</li>
        <li>Pricing</li>
        <li>Contact</li>
      </ul>
    </div>

    </div>









    </div>

  )
}
export default Nav  