import React from 'react'

const Buttons = (props) => {
  return (
    <div className='flex mt-[1rem]'>
      <div className='bg-orange-800 text-2xl text-white p-2 rounded-full '>{props.text}</div>
      
    </div>
  )
}

export default Buttons
