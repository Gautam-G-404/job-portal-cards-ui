import { Bookmark } from "lucide-react";
const Card=(props)=>{
  console.log(props);
    return (
        <div
        id="card"
        className="h-72  w-65 bg-white rounded-[20px] p-5 flex flex-col justify-between transition hover:-translate-y-2 hover:shadow-xl duration-300"
      >
        <div id="top" className="flex items-center justify-between">
          <div className="h-14 w-14 bg-[#f4f1f1] rounded-full flex items-center justify-center">
            <img
              className="rounded-full w-10 h-10 object-contain"
              src={props.brand}
              alt={props.company}
            />
          </div>
          <button className="h-7 w-15 flex justify-between items-center rounded p-1.5 bg-gray-100 hover:bg-gray-200 transition">
            Save <Bookmark size={15} />
          </button>
        </div>
        <div id="center" className="bg-white">
          <div className="flex items-center gap-2">
  <h3 className="font-medium">{props.company}</h3>
  <span className="text-xs text-gray-400">{props.datePosted}</span>
</div>
          <h2 className="font-bold line-clamp-2">{props.jobRole}</h2>
          <div className="flex flex-row">
            <h4 className="px-2 py-1 text-xs rounded-md bg-gray-100 text-gray-700 items-center hover:bg-blue-200">
              {props.type}
            </h4>
            <h4 className="px-2 py-1 text-xs rounded-md bg-gray-100 text-gray-700 items-center hover:bg-blue-200 ml-0.5">
              {props.level}
            </h4>
          </div>
        </div>
        <div
          id="bottom"
          className="mt-auto border-t border-t-[#cec8c8e4] flex flex-row justify-between"
        >
          <div>
            <h3 className="font-semibold">{props.pay}</h3>
            <p className="text-[#b9b3b3] text-xs">Mumbai, India</p>
          </div>
          <button className="bg-black text-white text-sm rounded h-8 mt-2 p-1 flex items-center hover:bg-gray-700">
            Apply Now
          </button>
        </div>
      </div>
    )
}

export default Card;