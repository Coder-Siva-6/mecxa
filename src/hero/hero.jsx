import React from 'react'
import Nav from './nav.jsx'
import Ellipse  from '../assets/Ellipse 3.png'
import svg from '../assets/Vector.png'
import wing from '../assets/pngwing.com.png'
import heroimg from '../assets/heroimg.png'
import img1 from '../assets/courses.png'
import img2 from '../assets/training.png'
import img3 from '../assets/web.png'
const Hero = () => {

const newCardData = [{image: img1, title: 'Courses', description: 'Practical, industry-oriented courses for students.'},
    {image: img3, title: 'Website Development', description: 'Professional and modern websites tailored for business growth.'},
                     
                     {image: img2, title: 'Training & Internships', description: 'Real-time training and internships with hands-on experience.'}]

  


const cards = function (data){   // card component
    return(
        <div className='flex flex-col md:flex-row justify-between'>
            {

          
        data.map((item,index)=>(
           
               <div key={index} className='mx-4 h-30 md:h-30 2xl:mx-10 m-4 p-4 flex space-x-4 md:w-1/3 justify-center items-center border-2 border-gray-300 rounded-lg 2xl:rounded-xl shadow-lg hover:scale-101 transition-transform duration-300 '>
                <div><img className='w-35 md:w-50 h-auto ' src={item.image} alt="" /></div>

                <div className='flex flex-col justify-center md:gap-y-2 '>
                     <div> <h1 className=' text-lg md:text-xl font-bold font-sans'> {item.title}</h1></div>
                        <div><p className='text-gray-700 text-sm md:text-base'>{item.description}</p></div>

                </div>
               

               </div>
            
        ))
          }
        </div>
    )
}







  return (
    <div className='relative overflow-hidden '>

             {/* ellipse design  */}
         <div className=' absolute top-[20%] right-0  md:translate-0  md:-top-[10%] 2xl:-top-[20%] md:-right-[13%] 2xl:right-[1%]'>   
        <img className=  ' size-200  md:size-250 2xl:size-250' src={Ellipse} alt="" />
      </div> 
        {/* hero img  */}
        <div className=' absolute top-[35%] md:top-[10%] right-0 md:translate-x-[50%] md:right-[20%]  md:w-1/2 z-10  '>
            <img  className= ' w-150 md:w-130'src={heroimg} alt="" />
        </div>


{/* text content */}
      <Nav />
    <div className='container  mx-auto relative   '>

      
      

         
      <div className='md:mt-20 px-4 flex flex-col justify-center items-start w-full md:w-1/2  z-10'>
        <h1 className='text-5xl font-bold text-start mt-10  md:mt-20 z-10'>
            MECXA  IT SOLUTIONS
        </h1>
        <h2 className='text-2xl font-semibold text-start mt-4  z-10'>Professional Web & Training Services</h2>
        <p className='text-justify mt-4  z-10'>We provide professional website development and IT solutions for businesses, while empowering students through practical courses and real-time internship programs designed for today’s industry needs.</p>

        {/*  button component */}
         <div className='mt-6 space-x-4 z-10'>
            <button className='bg-blue-600 shadow-2xl  text-white px-4 py-2 rounded-md'>Get a Website</button>
            <button className='border-2 shadow-2xl border-blue-500 text-blue-500 px-4 py-2 rounded-md'>Join Internship</button>
         </div>
      
      
      
      
      {/* <div className=' absolute  z-1 top-[10%] left-[25%] opacity-10  '>
       <img src={wing} alt="" />
      </div> */}
      </div>


       <div className='mt-130  md:mt-40 mb-20  z-10'>

       {cards(newCardData)}
       </div>
      
    </div>
    
    </div>
  )
}

export default Hero
