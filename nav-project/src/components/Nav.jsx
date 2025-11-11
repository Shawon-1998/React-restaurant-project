import React, { useState } from 'react'
import logo from '../assets/Logo.png'
import logo1 from '../assets/Logo.png'
import logo2 from '../assets/Logo.png'

import { FaBarsStaggered } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";





const Nav = () => {

const [change, setChange] = useState(true)
const handleClick =()=>{
 setChange(!change)
}

  return (
    <>
      <div className='absolute top-0 w-full lg:static '>
        <nav className='flex justify-between items-center container '>
          <div className='mx-auto lg:mx-0'>
             <img src={logo} alt="" />
             
          </div>
          <ul className='text-white hidden lg:flex gap-8 font-mine '>
            <li>Welcome</li>
            <li>Our menu</li>
            <li>Franchise</li>
            <li>Contact</li>
          </ul>
          <div className=' gap-4 items-center hidden lg:flex '>
            <FaCartArrowDown className='text-white text-3xl' />
            <FaMagnifyingGlass className='text-white text-2xl' />
          </div >
         
          
        </nav>
         <div className='flex justify-between lg:hidden container '>
          <FaBarsStaggered onClick={handleClick} className='text-white text-2xl lg:hidden' />
            <FaCartArrowDown className='text-white text-3xl' />
          </div > <br />
            <ul className={` ${ change ? "hidden" : "block"} text-white lg:gap-8 font-mine gap-4 container`}>
            <li>Welcome</li>
            <li>Our menu</li>
            <li>Franchise</li>
            <li>Contact</li>
          </ul>
      </div>

    </>
  )
}

export default Nav
