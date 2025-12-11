import React from 'react'
import {ArrowUpRight} from 'lucide-react'
const Left = () => {
  return (
    <div className='w-1/2 h-full flex flex-col justify-between  p-[2vw]'>
    <div className='pt-[1vw]'>
     <h1 className='text-[4vw] font-semibold leading-[4vw]'>Prospective</h1>
     <h1 className='text-[4vw] font-semibold leading-[4vw]'>Costomer</h1>
     <h1 className='text-[4vw] font-semibold leading-[4vw]'>Segmentation</h1></div>
     <div>
        <p className='text-[2vw] leading-[2.5vw]'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit quasi officia quos dolorem architecto a illo, enim quaerat! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, a.</p>
     </div>
     <ArrowUpRight size={70} />
    </div>
  )
}

export default Left