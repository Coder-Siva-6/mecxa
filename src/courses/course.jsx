import React from 'react'
import fullstackImg from '../assets/fullstack.jpg';
import backendImg from '../assets/backend.webp';
import pythonImg from '../assets/python.avif';
import frontendImg from '../assets/frontend.jpg';
import devopsImg from '../assets/devops.jpg';
import javaImg from '../assets/java.jpg';
import cloudComputing from '../assets/aws.jpg';


 const Course = () => {

 const courses  = [
    {
      title: 'Full-Stack Web Development',
      img: fullstackImg
    },{
      title: 'Frontend Development',
      img: frontendImg
    },
    {
      title: 'Backend Development',
      img: backendImg
    },
    {
      title: 'Python Programming',
      img: pythonImg
    },{
      title: 'Cloud Computing (AWs)',
      img: cloudComputing
    },{
      title: 'DevOps',
      img: devopsImg
    },{
      title: 'Java Programming',
      img: javaImg
    }
  ]

const courseCard = function(data){
  return(
    <div className='flex flex-wrap gap-x-2 2xl:gap-x-5 mt-10 md:mx-10 justify-center gap-y-15 md:gap-y-10'>
      {data.map((course, index) => (
        <div key={index} className='  md:p-5 w-90  md:w-70 h-70 md:h-60 2xl:w-100 2xl:h-80 flex  flex-col justify-start items-center border-gray-300 rounded-lg 2xl:rounded-xl hover:scale-101 transition-transform duration-300 '>
          <img src={course.img} alt={course.title} className='  w-full h-70 hover:shadow-[4px_4px_15px_1px_rgba(0,0,0,0.2)] rounded-2xl hover:scale-103 transition-transform duration-300 object-cover mb-3 hover:blur-[0] blur-[0.2px]' />
          <h2 className='text-xl md:text-lg font-semibold'>{course.title}</h2>
        </div>
      ))}
    </div>
  )
}

  return (
    <div className='container mx-auto mt-20 md:mt-40 md:mb-20'>
      <h1 className='text-4xl font-bold text-center'>Career Tracks </h1>
      <div className='flex justify-center  md:px-4 pb-10 '>
        {courseCard(courses)}
      </div>






    </div>
  )
}
export default Course ;