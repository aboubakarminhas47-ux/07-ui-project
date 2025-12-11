import React from 'react'
import Left from './Left'
import Right from './Right'

const Herosection = (props) => {
  return (
    <div className='w-full h-[90vh] flex '>
        <Left />
        <Right  Data={props.Data} />
    </div>
  )
}

export default Herosection