import React from 'react'
import Rightcardcontant from './Rightcardcontant'
const Rightimg = (props) => {
  return (
     <div className='w-[50%] h-[85vh] relative shrink-0 overflow-hidden '>
            <img  className='w-full h-full   object-cover rounded-3xl  '
          src={props.img} alt="" />
          <Rightcardcontant id={props.id} title={props.title} />
          </div>
  )
}

export default Rightimg