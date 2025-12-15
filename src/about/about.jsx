import React from 'react'
import img from '../assets/about.png'

const About = () => {
  return (
    <div className='container mx-auto mt-20 md:mt-40 mb-20'>
      <h1 className='text-4xl font-bold text-center'>ABOUT US </h1>
      <div className='flex flex-col md:flex-row md:space-x-30 items-center mx-5  md:mx-10'>

        {/* left side logo with text */}
        <div className='  '>
          <img className='w-500 md:w-400 h-auto' src={img} />
        </div>
        <div className='text-start gap-y-2 md:gap-y-3 flex flex-col '>
          <h1 className='text-xl md:text-3xl font-bold'>We provide perfect IT & <br /> technology solutions</h1>
          <h2 className='text-lg md:text-lg font-semibold'>We are committed to empowering businesses and students through innovative web solutions and practical internship programs.</h2>
          <p className='mt-4 text-sm md:text-lg text-justify'>
            Our dedicated team works closely with clients and students to deliver reliable solutions, practical learning, and meaningful results. By combining innovation, hands-on experience, and continuous support, we create an environment where businesses thrive and students build confident, industry-ready careers.
          </p>
        </div>


      </div>




    </div>
  )
}



export default About
