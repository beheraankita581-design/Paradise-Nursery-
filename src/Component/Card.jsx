import React from 'react';
// import image from 'images.jsx';
import image1 from '../assets/image1.avif';
 import { LuLeafyGreen } from "react-icons/lu";
 import { GiChickenOven } from "react-icons/gi";
import { food_items } from '../Food';

const Card = ({name,image,id,price,button,type}) => {
  return (
    <div className=' hover:border-2  border-green-300  w-[300px] h-[400px] bg-white p-4  rounded-lg ml-2 shadow-2xl'>
      <div  className='w-[100% ] h-[60%] overflow-hidden rounded-lg '>
<img src={image} alt="img " className='object-cover ' />
      </div>
      <div className='text-xl font-semibold mt-4'>
       {name}

      </div>
      <div className='text-xl py-2 font-semibold flex justify-between text-emerald-400'>
Rs{price}   
<div className='flex '>{type==="veg" ?<LuLeafyGreen /> :<GiChickenOven />}
   <span>{type}</span>
  
</div>
 
      </div>
    

  <div className='font-semibold text-xl rounded-md text-white
   bg-emerald-500 w-[100% ] h-[40px ]
    text-center py-2 cursor-pointer mt-2 transition-all hover:bg-green-300 shadow-2xl '>
   <button>{button}</button>
  </div>
    </div>
  )
}

export default Card
