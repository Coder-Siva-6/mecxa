import React from 'react'
import logo from '../assets/logo3.png'

 const Contact     = () => {
  return (
    <div className='bg-black text-white py-10 md:py-20 '>
     
        <div className=' space-y-5'>

        <h1 className=' text-2xl md:text-4xl font-bold text-center'>Let’s Build Your Digital Success Together</h1>
        <h3 className='text-sm md:text-md md:text-semibold  text-center text-gray-300 '>Connect with us for custom software and engineering solutions that drive <br /> efficiency, growth, and meaningful results for your business.</h3>
        </div>




            <div className='flex flex-col md:flex-row gap-2  items-center container mx-auto mt-20  '>

          
{/*-------------------------------------------- left side logo with content---------------------------------------------------------- */}
      
      <div className='md:flex-2'>

      
        <div className='mx-5 md:mx-20 space-y-5'>
             <img className='w-50' src={logo} alt="" />
            <p className='text-justify text-sm md:text-md text-gray-300'>We are dedicated to delivering reliable web and technology solutions while supporting students through practical courses and internship programs. Our goal is to become your trusted partner in business growth and skill development through innovative, real-world technology solutions.</p>
        </div>
        </div>

        {/*--------------------------------------------------Quick links--------------------------------- */}

         <div className=' self-start mx-10   md:flex-1 order-3 md:order-2 '>
          <ul className='flex flex-col gap-y-1   '><h2 className='text-lg font-semibold mb-3'>Quick Links</h2>
          <li><a href="#home">Home</a></li>
          <li><a href="">Services</a></li>
          <li><a href="">Career</a></li>
          <li><a href="">About</a></li>
          <li><a href="">Contact</a></li>
          </ul>
         </div>



         <div className='md:flex-1 order-2 md:order-3 '>
          <div className='mx-5 flex flex-col gap-3 md:w-2/3'>


          <h1 className='text-lg font-semibold'> Get in Touch</h1>
          <p className='text-gray-200 text-sm'>Connect with MECXA for professional IT services, training programs, and career guidance.
Our team will get back to you as soon as possible.</p>
           <a
    href="mailto:mecxa.tech@gmail.com"
    className="text-blue-600 font-medium hover:underline"
  >
    mecxa.tech@gmail.com
  </a>
              </div>
         </div>




          </div>





        <div className=' mx-20 border-b-1 border-gray-700  mt-10 '>

        </div>
        <p className='text-center text-sm text-gray-400'>Copyright © 2025 Mecxa. All rights reserved.</p>







    </div>
  )
}

export default Contact  