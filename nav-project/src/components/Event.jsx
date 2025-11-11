import React, { useState } from 'react'


const Event = ({click}) => {

 
  return (
    <>
     <div>
       <button  className='py-5 px-12.5 bg-sky-600 text-white rounded-full' onClick={click}>Clear it</button>
     </div>
     
    </>
  )
}

// const Event = () => {

//   const[change,setChange]=useState(false)
//   return (
//     <>
//      <div>
//        <button  className='py-5 px-12.5 bg-blue-600 text-black rounded-full'onClick={()=>setChange(!change)}>Clear it</button>
//      </div>
     
//     </>
//   )
// }

export default Event
