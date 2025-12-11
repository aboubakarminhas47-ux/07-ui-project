import React from 'react'
import { ArrowRight } from 'lucide-react'
const Rightcardcontant = (props) => {
  return (
        <div className='w-full flex flex-col justify-between p-5 h-full rounded-3xl absolute top-0 left-0 '>
            <h1 className='bg-white text-black w-fit text-2xl rounded-full py-[0.5vw] px-[1vw]'>{props.id+1}</h1>
            <p className='text-[1.7vw] mt-[6vw] text-white '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium ea et fugit ipsa expedita. Adipisci iste quo placeat ratione vel.</p>
            <div className='flex items-center mb-5 justify-between'>
                <h2 className='text-[1.6vw] text-white bg-blue-500 px-5 py-3 rounded-full '>{props.title}</h2>
                <ArrowRight className='text-white'
                 size={45} />
            </div>
          </div>
  )
}

export default Rightcardcontant