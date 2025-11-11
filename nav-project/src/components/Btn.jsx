import React, { useState } from 'react'



const Btn = ({onclick}) => {
// const[count,setCount]=useState(0)
 
// const click = ()=>{
 
//   setCount(count+1)
  
// }
  return (
      <button className='py-5 px-12.5 bg-sky-600 text-white rounded-full'
       onClick={onclick} >Order now </button>
  )
}

export default Btn
