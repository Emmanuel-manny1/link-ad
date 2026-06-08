import { About } from "./about";
import { Board } from "./board";
import { Activity } from "./activity";
import { Link } from "react-router-dom"; // 1. Imported NavLink


export const Dash = () => {
  

  return (
    <>
      

      <div className="flex justify-between items-center bg-gradient-to-r from-[#FF6B00] to-white rounded-md p-5 text-white my-3 mx-4">
        <div>
          <h1 className="font-semibold text-xl">Welcome back, Emmanuel </h1>
          <p className="mt-1 text-gray-600">
            Track campaigns and discover advertising opportunities
          </p>
        </div>
        <Link
          to="/explore-billboard"
          className="rounded-xl bg-[#FF6B00] py-2 px-4 text-white items-center cursor-pointer hover:bg-[#e05e00] transition-colors duration-200"
        >
          Explore Listings
        </Link>
      </div>
      <About />
      <Board />
      <Activity />
    </>
  );
};
