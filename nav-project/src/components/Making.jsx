import React from 'react'
import logo from '../assets/Video.png'
import { PiPlayPauseLight } from "react-icons/pi";

const Making = () => {
  return (
    <>
      <div className='container'>
        <div className='lg:pt-37.5 pt-20'>
          <h2>Why We are Best Food Maker</h2>
          <p className='text-center text-white lg:w-[820px] mx-auto pt-4 pb-17.5'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem <span className='block'>scrambled it to make a type specimen book.</span></p>
        </div>
        <div className='lg:flex justify-between pb-37.5'>
          <p className=' lg:w-[513px] lg:leading-8.5 text-lg text-justify'>It is a long established fact that a reader will be distracted layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The normal distribution of letters, as opposed to using 'Content  Many desktop publishing packages and web page editors search for 'lorem ipsum' will uncover many web sites still in humour and the like. <a className='font-bold' href="#">Read More</a></p>
          <div class=" relative  ">
            <div class="w-full ">
              <img src={logo} alt="" />
            </div>
            <div
              class="pulse h-15 w-15 lg:h-23 lg:w-23 bg-white top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] rounded-full absolute ">
                
              <PiPlayPauseLight className=' text-black top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-2xl absolute' />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Making
