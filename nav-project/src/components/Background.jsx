import React, { useState } from 'react'
import Btn from './Btn'

const Background = () => {
  const [change, setChange] = useState(true)
  const [color, setColor] = useState("white")

  const click = () => {
    color == "white" ? setColor("shadow-sky-400") : setColor("white")
  }

  return (
    <>
      <div className=' bg-[url(assets/Background.png)] bg-cover bg-center bg-no-repeat]'>

        <div className='container '>
          <div className='pt-[106px] pb-[246px] '>
            {
              change ?
                <div>
                  <h1 className={`lg:text-[66px] text-[29px] font-black font-mine  mt-[86px] lg:mt-0 text-${color}`}>Welcome! <span className='block'>We Made Delicious</span> <span className='block'>Food for You</span></h1>
                  <p className='text-[20px] text-white pt-2.5 pb-10'>Lorem Ipsum is simply dummy text of the printing and <span>typesetting industry.</span> </p>
                </div> : null
            }
            {/* <Btn onclick={()=>setChange(!change)} /> */}
            <Btn onclick={click} />
          </div>
          <ul className={` ${change ? "hidden" : "block"} text-white lg:hidden gap-8 font-mine`}>
            <li>Welcome</li>
            <li>Our menu</li>
            <li>Franchise</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Background
