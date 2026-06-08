import { Link } from "react-router-dom";
export const ListCards = ({ img, title, location, price }) => {
  return (
    <div className="flex flex-col gap p-[10px] rounded-md w- mt-5 shadow">
      <img src={img} alt="" className="w-full max-w-full object-contain" />
      <h3 className=" font-semibold text-sm pt-5 ">{title}</h3>
      <p className=" text-sm mt-2">{location}</p>
      <div className="flex flex-col mt-4">
        <p className=" text-xs pl-1 ml-2">Starting From </p>
        <p className="font-semibold pl-1 ml-2 text-xl">{price} /Week</p>
      </div>
      <div className="flex gap-15 justify-between pt-6">
        <button className="whitespace-nowrap rounded-lg bg-[#FF8A50] px-3 py-2 text-xs text-[white] cursor-pointer">
          Save Listing
        </button>
        <Link to="/details" className="whitespace-nowrap rounded-lg bg-[#FF8A50] px-3 py-2 text-xs text-[white] cursor-pointer">
          View Details
        </Link>
      </div>
    </div>
  );
};
