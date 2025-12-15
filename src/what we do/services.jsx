import React from 'react'

import img4 from '../assets/plan.png'
import img5 from '../assets/exe1.png'
import img6 from '../assets/test.png'
import { FaLaptopCode, FaUserGraduate } from "react-icons/fa";
import { MdWeb, MdSupportAgent, MdSchool, MdWorkOutline } from "react-icons/md";
import { PiCertificateBold } from "react-icons/pi";
import { HiOutlineLightBulb } from "react-icons/hi";
import { BsPersonWorkspace } from "react-icons/bs";

 const Services = () => {

const businessCard = [
  {
    icon: FaLaptopCode,
    title: "Website Development",
    description:
      "We design and develop modern, responsive, and high-performance websites tailored to your business goals, helping brands build credibility and grow digitally."
  },
  {
    icon: MdWeb,
    title: "Custom Web Solutions",
    description:
      "We build customized web applications and digital solutions based on your specific requirements, ensuring scalability, performance, and long-term value."
  },
  {
    icon: MdSupportAgent,
    title: "IT Consulting & Support",
    description:
      "We provide strategic IT guidance, technical support, and solution planning to help businesses make informed technology decisions and maintain reliable systems."
  },
  {
    icon: MdSchool,
    title: "Bootcamps",
    description:
      "Intensive, hands-on programs focused on practical skills and real-world project building under expert guidance."
  },
  {
    icon: PiCertificateBold,
    title: "Certification Courses",
    description:
      "Structured, step-by-step courses designed to build strong technical foundations and provide recognized certification."
  },
  {
    icon: MdWorkOutline,
    title: "Training & Internships",
    description:
      "Real-time training and internship programs offering hands-on project experience, mentorship, and industry exposure."
  },
  {
    icon: HiOutlineLightBulb,
    title: "Placement Guidance",
    description:
      "Career-focused support including resume building, portfolio development, and interview preparation."
  },
  {
    icon: BsPersonWorkspace,
    title: "1-on-1 Personalized Learning",
    description:
      "Tailored learning experiences designed to meet individual student needs and career goals."
  }
];

  
const card = [{
    img:img4,
    title:"Initiation & Planning",
    des:'Setting clear objectives with a focused project roadmap'
},{
img:img5,
    title:"Execution & Development",
    des:'Transforming plans into impactful, results-driven solutions'
},{
img:img6,
    title:"Testing & Maintenance",
    des:'Ensuring optimal performance with ongoing support and updates'
}]


const servicesCards = function(data){
    return(
        <div className='flex justify-center  gap-5  2xl:mx-20 items-center flex-wrap'>
          {
            data.map((item,index)=>(
                <div key={index} className='bg-linear-to-br from-gray-200 from-10% to-white w-70 h-60 flex flex-col justify-start items-start gap-y-2  border-gray-400 rounded-lg 2xl:rounded-xl p-6 shadow-lg hover:shadow-2xl hover:scale-102 hover:-translate-y-2 transition-transform duration-500 '>
                    <item.icon className='text-4xl text-blue-500 self-start' />
                    <h1 className='text-lg font-semibold'>{item.title}</h1>
                    <p className="text- text-sm text-gray-700">{item.description}</p>
                </div>
            ))
          }
        </div>
    )
}









  return (
    <div className='   container mx-auto md:mt-20 '>
        <div className='flex justify-center '>

        
        <div className='md:px-4 pb-10 w-[70%] '>

     <h1 className='text-center font-bold text-4xl mt-10 '>WHAT WE DO</h1>
     <p className='text-center font-semibold text-sm text-gray-600 '>LEARN TO LEAD</p>
    <p className=' text-justify md:text-center  text-md text-gray-700 my-10 '>At MECXA IT Solutions, we deliver modern technology services for businesses while empowering students through structured learning and internship programs. Our services are designed to create real impact through innovation, quality, and practical execution.<br /> business grow</p>
        </div>
        </div>
   <div className=''>
      

      <div>
         {servicesCards(businessCard)}
      </div>
   

   
   
   
   
   
   
   </div>



     







    <h1 className='text-center font-bold text-4xl mt-30  pb-20'>Our working process on how <br /> to grow your business</h1>
    <div className=' flex flex-col md:flex-row justify-center gap-y-20 md:gap-10 mt-15  mx-20 items-center'>
        {
            card.map((item,index)=>(
                <div key={index} className='w-80 flex flex-col justify-between  h-70 md:h-80 items-center md:gap-y-5'>
                    <div>
                        <img className='w-45 h-auto' src={item.img} alt="" />
                    </div>
                  
                    <div className='text-center space-y-1 md:space-y-3 px-5'>
                        <h1 className='text-xl  font-semibold'>{item.title}</h1>
                        <p className='text-md text-gray-700'>{item.des}</p>
                    </div>
                </div>
            ))
        }


    </div>



    </div>
  )
}
export default Services 