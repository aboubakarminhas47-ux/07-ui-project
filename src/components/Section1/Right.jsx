import React from 'react'
import Rightimg from './Rightimg'


const Right = (props) => {
  console.log(props.Data);
  
  return (
    <div className='right w-1/2 overflow-auto overflow-x-auto h-full flex flex-nowrap gap-10  p-4 '>
       {props.Data.map((elem,idx)=>{
        return <Rightimg key={idx} id={idx} img={elem.img} title={elem.title} />
       })}
    </div>
  )
}

export default Right