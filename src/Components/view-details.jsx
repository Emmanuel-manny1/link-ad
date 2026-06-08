import { Visible } from "./visible";
import { Overview } from "./overview";
import { Link } from "react-router-dom";

export const ViewDetails = () => {
  return (
    <>
      <div className="flex justify-between items-center p-7 pl-5">
        <p>Explore &gt; Lagos &gt; Victoria Island Billboard</p>
      </div>

      {/* Outer wrapper — wider than the image to allow card overflow */}
      <div className="relative w-[950px]">
        {/* Image + text overlay */}
        <div className="relative w-[750px]">
          <img
            className="w-[750px] h-[520px] object-contain"
            src="/images/big-led.png"
          />
          <div className="absolute bottom-4 inset-0 flex flex-col items-center justify-end  text-center">
            <p className="text-white font-bold text-3xl">
              Victoria Island LED Billboard
            </p>
            <p className="text-white text-xs pt-2">
              Victoria Island Lagos • Prime Commercial District
            </p>
          </div>
        </div>

        {/* White card — overlaps image and bleeds out to the right */}
        <div className="absolute  top-6 right-0 w-[320px] bg-white/50 backdrop-blur-md rounded-2xl shadow-lg p-6 flex flex-col gap-3">
          <p className="text-sm text-gray-500">Starting from</p>
          <p className="text-3xl font-bold">₦450,000/week</p>

          <Link
            to="/campaign"
            className="bg-orange-500 hover:bg-orange-600 text-white text-center font-semibold py-3 rounded-lg cursor-pointer"
          >
            Request Booking
          </Link>
          <button className="border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg cursor-pointer">
            Contact Agent
          </button>

          <div className="flex items-center gap-3">
            <img
              src="/images/profile-group.png"
              className="w-10 h-10 rounded-full object-contain"
            />
            <div>
              <p className="font-semibold text-sm">Cubelink Media</p>
              <p className="text-xs text-gray-500">Responds within 2 hours</p>
            </div>
            <span className="ml-auto text-xs text-green-600 font-medium">
              Verified
            </span>
          </div>

          <hr />

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Availability</span>
              <span className="font-semibold">Available now</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Minimum duration</span>
              <span className="font-semibold">1 week</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Category</span>
              <span className="font-semibold">LED digital</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Lighting</span>
              <span className="font-semibold">24/7 illuminated</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center mt-2">
        <Visible />
      </div>

      <div className="flex items-center w-[980px] p-5 ml-5">
        <div className="bg-white p-5 pr-10 rounded-2xl w-[650px] ">
          <h2 className="font-bold text-xl">Overview</h2>
          <p className="text-gray-500 whitespace-nowrap pr-5 pt-2 text-xs">
            Prime digital billboard positioned in one of Lagos highest traffic
            commercial districts
          </p>
          <div className=" flex gap-3 space-x-5 items-center w-[600px]">
            <Overview />
          </div>
        </div>

        <div className="flex flex-col h-[330px] w-[600px] space-y-4 bg-white p-5 ml-5 rounded-2xl">
          <h2 className="font-semibold">Specifications</h2>
          <div className="flex flex-col space-y-3 gap-2 text-sm">
            <div className="flex justify-between text-xs">
              <span className="text-xs">Display type</span>
              <span className="text-xs">LED digital</span>
            </div>

            <div className="flex justify-between">
              <span>Dimensions</span> <span>48ft*14ft</span>{" "}
            </div>

            <div className="flex justify-between">
              <span className="text-xs">Traffic volume</span>{" "}
              <span className="text-xs">85k per day</span>
            </div>

            <div className="flex justify-between">
              <span className="text-xs">Viewing distance</span>
              <span className="text-xs">500m</span>{" "}
            </div>

            <div className="flex justify-between">
              <span className="text-xs">Lightning</span>{" "}
              <span className="text-xs">24/7</span>
            </div>

            <div className="flex justify-between">
              <span className="text-xs">Availability</span>{" "}
              <span className="text-xs">Available now</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
