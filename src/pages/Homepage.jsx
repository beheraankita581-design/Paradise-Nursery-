
import React, { useState } from 'react'
import Navbar from '../Component/Navbar'
// import { category as catagory, category } from '../category'
// import { Category } from '../category'
import {category } from '../category'
import Card from '../Component/Card'
import { food_items } from '../Food'
import LastText from '../Component/LastText'



function Homepage(){
  let [cat,setCat]=useState(food_items)

     function filter(category){
    if(category==="All"){
      setCat(food_items)
    }else{
      let List=food_items.filter((item)=>(item.food_category===category))
      setCat(List)
    }
  }
 
 

  

  return (
    <div className='bg-slate-200 w-full min-h-screen'>
     <Navbar/>
    
     <div className='flex flex-wrap items-center justify-center gap-7 w -[100%] py-8' >
     {
      category.map((item)=>{
        return <div className=' px-8.5 duration-300 cursor-pointer transition-all  hover:bg-green-200
         rounded-md shadow-xl  text-[16px] font-semibold 
          text-gray-600 w-[140px] h-[150px] bg-white items-start 
          justify-center gap-5 flex flex-col ' onClick={()=>filter(item.name)}>
           {item.images}
          {item.name}
         
          
          </div>
      })
     }
     </div>
   <div  className='w-full flex flex-wrap gap-5 px-5'>
    {cat.map((item)=>(
      <Card 
      name={item.food_name}
      image={item.food_image}
      id={item.id}
      price={item.price}
      button={"Add to Dish"}
      type={item.food_type}
      />
    ))}
    <div className='w-full h-[200px] bg-blue-200'>
        <LastText/>
    </div>
    
   </div>
  
    </div>
    
  )
}

export default Homepage
