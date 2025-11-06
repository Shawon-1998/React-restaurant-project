import React, { useState } from 'react'
import logo from '../assets/Logo.png'
import logo1 from '../assets/Logo.png'
import logo2 from '../assets/Logo.png'

const Nav = () => {
  return (
    <>
     <div>
      <nav className='flex justify-between items-center container'>
       <div> <img src={logo} alt="" /></div>
        <ul className='text-white flex gap-8'>
          <li><a href="#">Welcome</a></li>
          <li><a href="#">Our menu</a></li>
          <li><a href="#">Franchise</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
        <div>
          
        </div>
      </nav>
     </div>
    
    </>
  )
}

export default Nav
