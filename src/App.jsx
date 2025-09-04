import { useState } from 'react'
 
import './App.css'
import Testimonials from './component/Testimonials'
import reviews from './data'
function App() {
  

  return (
    <div className='flex flex-col w-[100vw] h-[100vh] justify-center items-center mx-auto  bg-amber-100 '>
     <div className='text-center'>
      <h1 className='text-4xl font-bold'>OUR TESTIMONIALS</h1>
      <div className='bg-violet-900 h-1 w-79 mx-auto'></div>
      <Testimonials reviews={reviews}/>
     </div>
    </div>
  )
}

export default App
