import { useState } from 'react'
import Hero from './hero/hero.jsx'
import Services from './what we do/services.jsx'
import About from './about/about.jsx'
import Contact from './contact/contact.jsx'
import Course from './courses/course.jsx'
import Maintenance from './maintenanc.jsx'
function App() {


  return (
    <>
     
      <div className='bg-white text-black overflow-hidden'>
        <Maintenance />
        <Hero />
        <Services />
         <Course />
        <About />
        <Contact />
      </div>

    </>
  )
}

export default App


