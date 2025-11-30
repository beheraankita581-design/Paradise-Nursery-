
import React from 'react'
import { MdOutlineFastfood } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { LuShoppingBag } from "react-icons/lu";

const Navbar = () => {
  return (
    <div className='w-full h-[60px]  px-6  md:px-8 flex justify-between items-center  '>
    <div className="logo w-[60px] h-[60px]  bg-white flex display-center items-center 
    justify-center mt-4  rounded-md shadow-xl  hover:bg-green-200">
<MdOutlineFastfood className="w-[30px] h-[30px] text-emerald-500" />
    </div>
    <form className='w-[45%] md:w-[70%] h-[85%] bg-white flex items-center px-10 gap-10 rounded-md shadow-md mt-[15px]  hover:bg-blue-200'>
<IoIosSearch className="w-[20px ] h-[20px ] text-emerald-500"  />
<input type ="text" placeholder='Search Items...' className=" w-full h -[60px]  text-[14px] md:text-[20px] outline-none"/>
    </form>
    <div className="logo w-[60px] h-[60px] bg-white flex display-center   hover:bg-green-200 items-center 
    justify-center mt-4 rounded-md shadow-xl relative">
      <span className='absolute top-1 text-green-500  font-bold right-2'> 0</span>
<LuShoppingBag className="w-[30px] h-[30px] text-emerald-600" />
    </div>
    </div>
  )
}

export default Navbar
