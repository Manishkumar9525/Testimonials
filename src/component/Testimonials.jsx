import { useState } from "react";
import Card from "./Card";
import { FiChevronLeft,FiChevronRight } from "react-icons/fi";
function Testimonials(props){
  let reviews=props.reviews;
  
 const[index,setindex]=useState(0);



function leftsiftHandler(){
   if(index-1<0){
       setindex(reviews.length-1);
   }else{
       setindex(index-1);
   }
}
function rightsiftHandler(){
if(index+1>=reviews.length){
       setindex(0);
   }else{
       setindex(index+1);
   }
}
function supriseHandler(){
  let randomindex=Math.floor(Math.random()*reviews.length);
  setindex(randomindex);
}

  return(
    <div className="bg-slate-400">
      <Card reviews={reviews[index]}  />
      <div className="flex justify-center text-3xl gap-3 font-bold mx-auto m-3 w-[700px]  ">
        <button className="cursor-pointer" onClick={leftsiftHandler}>
          <FiChevronLeft />
        </button>
        <button className="cursor-pointer"onClick={rightsiftHandler} >
          <FiChevronRight/>
        </button>
      </div>

      <div className="">
      <button className="  p-2 px-3 font-bold text-white bg-violet-500 rounded-sm m-4 hover:bg-blue-900 cursor-pointer transition-all duration-200" onClick={supriseHandler}>
        Suprise me
      </button>
      </div>
    </div>
  )
}
export default Testimonials;