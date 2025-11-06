import React from 'react'
import Btn from './Btn'

const Background = () => {
  return (
    <>
      <div className='container bg-[url(assets/Background.png)] h-[818px] bg-cover bg-center bg-no-repeat]'>
        <div className='h-[466px] w-[652px] pt-[106px] pb-[246px]'>
          <h1 className='text-[66px] font-black text-white'>Welcome!
            <span className='block'>We Made Delicious</span> <span className='block'>Food for You</span></h1>
          <p className='text-[20px] text-white pt-2.5 pb-10'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
          <Btn />
        </div>
      </div>
    </>
  )
}

export default Background
