import { TiThSmall } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { GiNoodles } from "react-icons/gi";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { MdOutlineDinnerDining } from "react-icons/md";
export const category=[
    {
        id:1,
        name:"All",
        images:<TiThSmall  className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:2,
        name:"Breakfast",
        images:<MdFreeBreakfast  className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:3,
        name:"Pasta",
        images:<GiNoodles  className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:4,
        name:"main_Course",
        images:<MdOutlineFoodBank  className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:5,
        name:"Pizza",
        images:<GiFullPizza  className="w-[60px] h-[60px] text-green-500"/>
    },
    {
        id:6,
        name:"Burger",
        images:<GiHamburger  className="w-[60px] h-[60px] text-green-500"/>,
    },
    {
        id:7,
        name:"Dinner",
        images:<MdOutlineDinnerDining  className="w-[60px] h-[60px] text-green-500"/>,
      
    },
]
