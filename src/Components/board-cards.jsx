export const BoardCards = ({ img, title, location, price }) => {
  return (
    <div className="flex flex-col gap p-[10px] rounded-md mt-5 shadow">
      <img src={img} alt="" className="w-full max-w-full object-contain" />
      <h3 className=" font-semibold text-sm pt-5 ">{title}</h3>
      <p className=" text-sm">{location}</p>
      <div className=" flex gap-3 px-1 py-1 pt-5 ">
        <button className="rounded-2xl bg-gray-200 px-2 py-1 text-xs text-[#000000] cursor-pointer">
          {" "}
          Led
        </button>
        <button className="rounded-2xl bg-gray-200 px-2 py-0.5 whitespace-nowrap text-xs text-[#000000] cursor-pointer">
          Digital display
        </button>
        <button className="whitespace-nowrap rounded-2xl bg-gray-200 px-2 py-0.5 text-xs text-[#000000] cursor-pointer ">
          High traffic
        </button>
      </div>
      <div className="flex gap-15 pt-6">
        <p className="font-semibold ">#{price} /week</p>
        <button className="whitespace-nowrap rounded-xl bg-[#FF6B00] px-3 py-2 text-xs text-[#000000] cursor-pointer">
          View
        </button>
      </div>
    </div>
  );
};
