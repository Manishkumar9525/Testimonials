import { FaChevronLeft, FaQuoteLeft,FaQuoteRight } from "react-icons/fa";


function Card(props){
  let review=props.reviews;
  return(
    <div className="flex flex-col md:relative w-[700px] bg-slate-400 p-2 px-3">
      <div className="absolute top-[-7rem] z-[10] mx-auto ">
        <img src={review.image} alt="Profile image" className="h-[140px] z-[25] aspect-square rounded-full w-[140px]"/>
        <div className="w-[140px] h-[140px] bg-violet-800 rounded-full absolute top-[-6px] z-[-10] left-[10px]"></div>
      </div>
      <div className="text-center mt-7">
        <h1 className="font-bold text-2xl">{review.name}</h1>
      </div>
      <div className="text-center mt-7">
        <p className="uppercase text-violet-300">
          {review.job}
        </p>
      </div>

      <div className="text-violet-400 mx-auto">
        <FaQuoteLeft/>
      </div>
      <div className="text-center mt-4 text-slate-500">
        {review.text}
      </div>

      <div className="text-violet-400 mx-auto">
        <FaQuoteRight/>
      </div>

      
      

    </div>
  )
}
export default Card;