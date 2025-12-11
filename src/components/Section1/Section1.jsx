import React from 'react'
import Navbar from './Navbar'
import Herosection from './Herosection'

const Section1 = (props) => {


  
  return (
    <div className='min-h-screen w-full  '>
        <Navbar />
        <Herosection Data={props.Data}  />
    </div>
  )
}

export default Section1